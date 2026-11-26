import * as THREE from "three";
import { HALF_LENGTH, TRACK_HALF, WHEELBASE_HALF, WHEEL_RADIUS, bottomAt, topAt } from "./profile";
import { surfacePoint } from "./bodyGeometry";

/**
 * A neural graph that lives on the vehicle surface.
 *
 * Signals originate only at the inputs (the camera and the wheel/vehicle-data
 * nodes) and spread inward through the network. Nothing flows back out to the
 * wheels, so the visual never suggests the model is controlling the car.
 */

type SurfaceCoord = { x: number; phi: number };

export type GraphNode = {
  position: THREE.Vector3;
  surface: SurfaceCoord | null;
  isSource: boolean;
  depth: number;
};

export type GraphEdge = {
  from: number;
  to: number;
  /** Polyline from `from` to `to`, hugging the body surface. */
  points: THREE.Vector3[];
  length: number;
};

export type NeuralGraph = {
  nodes: GraphNode[];
  edges: GraphEdge[];
  /** Outgoing edge indices per node, pointing away from the inputs. */
  outgoing: number[][];
  sources: number[];
};

/** Small deterministic PRNG (mulberry32) so the scene looks the same on every load. */
export const createRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const SURFACE_LIFT = 0.014;

const liftedSurfacePoint = (x: number, phi: number) => {
  const point = surfacePoint(x, phi);
  const centerY = (topAt(x) + bottomAt(x)) / 2;
  const outward = new THREE.Vector3(0, point.y - centerY, point.z).normalize();
  return point.addScaledVector(outward, SURFACE_LIFT);
};

const NODE_COUNT = 84;
const MIN_SPACING = 0.3;
const NEIGHBOURS = 3;
const MAX_EDGE = 0.78;
const EDGE_SUBDIVISIONS = 8;

export const createNeuralGraph = (seed = 7): NeuralGraph => {
  const random = createRandom(seed);
  const nodes: GraphNode[] = [];

  // Inputs: forward camera at the top of the windscreen, and the four wheels.
  const cameraCoord = { x: 0.48, phi: Math.PI / 2 };
  nodes.push({
    position: liftedSurfacePoint(cameraCoord.x, cameraCoord.phi),
    surface: cameraCoord,
    isSource: true,
    depth: 0,
  });
  [-1, 1].forEach((side) =>
    [-1, 1].forEach((end) =>
      nodes.push({
        position: new THREE.Vector3(end * WHEELBASE_HALF, WHEEL_RADIUS, side * (TRACK_HALF + 0.15)),
        surface: null,
        isSource: true,
        depth: 0,
      }),
    ),
  );

  // Network nodes spread over the visible upper body (sides and top).
  let attempts = 0;
  while (nodes.length < NODE_COUNT && attempts < 6000) {
    attempts += 1;
    const x = -HALF_LENGTH * 0.92 + random() * HALF_LENGTH * 1.84;
    const phi = 0.08 + random() * (Math.PI - 0.16);
    const position = liftedSurfacePoint(x, phi);
    const tooClose = nodes.some((node) => node.position.distanceTo(position) < MIN_SPACING);
    if (!tooClose) nodes.push({ position, surface: { x, phi }, isSource: false, depth: Infinity });
  }

  // k-nearest connections.
  const edgeKeys = new Set<string>();
  const pairs: [number, number][] = [];
  nodes.forEach((node, i) => {
    nodes
      .map((other, j) => ({ j, distance: node.position.distanceTo(other.position) }))
      .filter(
        ({ j, distance }) =>
          j !== i && distance < MAX_EDGE && !(node.isSource && nodes[j].isSource),
      )
      .sort((a, b) => a.distance - b.distance)
      .slice(0, node.isSource ? 2 : NEIGHBOURS)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!edgeKeys.has(key)) {
          edgeKeys.add(key);
          pairs.push([i, j]);
        }
      });
  });

  // Breadth-first depth from all inputs.
  const sources = nodes.flatMap((node, i) => (node.isSource ? [i] : []));
  const adjacency = nodes.map(() => [] as number[]);
  pairs.forEach(([a, b]) => {
    adjacency[a].push(b);
    adjacency[b].push(a);
  });
  const queue = [...sources];
  while (queue.length > 0) {
    const current = queue.shift() as number;
    adjacency[current].forEach((next) => {
      if (nodes[next].depth === Infinity) {
        nodes[next].depth = nodes[current].depth + 1;
        queue.push(next);
      }
    });
  }

  const buildPolyline = (from: GraphNode, to: GraphNode) => {
    if (!from.surface || !to.surface) return [from.position.clone(), to.position.clone()];
    const a = from.surface;
    const b = to.surface;
    return Array.from({ length: EDGE_SUBDIVISIONS + 1 }, (_, s) => {
      const t = s / EDGE_SUBDIVISIONS;
      return liftedSurfacePoint(a.x + (b.x - a.x) * t, a.phi + (b.phi - a.phi) * t);
    });
  };

  // Orient every edge away from the inputs; drop edges inside the same layer.
  const edges: GraphEdge[] = pairs.flatMap(([a, b]) => {
    if (nodes[a].depth === nodes[b].depth || !Number.isFinite(nodes[a].depth + nodes[b].depth)) {
      return [];
    }
    const [from, to] = nodes[a].depth < nodes[b].depth ? [a, b] : [b, a];
    const points = buildPolyline(nodes[from], nodes[to]);
    const length = points.reduce(
      (sum, p, k) => (k === 0 ? 0 : sum + p.distanceTo(points[k - 1])),
      0,
    );
    return [{ from, to, points, length }];
  });

  const outgoing = nodes.map(() => [] as number[]);
  edges.forEach((edge, index) => outgoing[edge.from].push(index));

  return { nodes, edges, outgoing, sources };
};

/** Position along an edge polyline, `t` in 0…1. */
export const pointOnEdge = (edge: GraphEdge, t: number, target: THREE.Vector3) => {
  const scaled = Math.min(0.9999, Math.max(0, t)) * (edge.points.length - 1);
  const index = Math.floor(scaled);
  return target.lerpVectors(edge.points[index], edge.points[index + 1], scaled - index);
};
