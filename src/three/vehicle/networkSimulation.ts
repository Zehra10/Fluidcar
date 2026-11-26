import * as THREE from "three";
import { createNeuralGraph, createRandom, pointOnEdge, type NeuralGraph } from "./neuralGraph";

const PULSE_COUNT = 56;
const WARM_UP_STEPS = 240;

type Pulse = { edge: number; t: number; speed: number };

export type NetworkSimulation = {
  nodeGeometry: THREE.BufferGeometry;
  lineGeometry: THREE.BufferGeometry;
  pulseGeometry: THREE.BufferGeometry;
  /** Advances pulses and node activations by `delta` seconds. */
  step: (delta: number) => void;
};

const createNodeGeometry = (graph: NeuralGraph) => {
  const positions = new Float32Array(graph.nodes.length * 3);
  const sizes = new Float32Array(graph.nodes.length);
  graph.nodes.forEach((node, i) => {
    node.position.toArray(positions, i * 3);
    sizes[i] = node.isSource ? 9 : 4.5;
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute(
    "aActivation",
    new THREE.BufferAttribute(new Float32Array(graph.nodes.length), 1),
  );
  return geometry;
};

/** Line segments; each vertex remembers which node's activation it glows with. */
const createLineGeometry = (graph: NeuralGraph) => {
  const positions: number[] = [];
  const owners: number[] = [];
  graph.edges.forEach((edge) => {
    for (let k = 0; k < edge.points.length - 1; k += 1) {
      const owner = k < (edge.points.length - 1) / 2 ? edge.from : edge.to;
      positions.push(...edge.points[k].toArray(), ...edge.points[k + 1].toArray());
      owners.push(owner, owner);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute(
    "aActivation",
    new THREE.BufferAttribute(new Float32Array(owners.length), 1),
  );
  return { geometry, owners };
};

const createPulseGeometry = () => {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(PULSE_COUNT * 3), 3),
  );
  geometry.setAttribute(
    "aSize",
    new THREE.BufferAttribute(new Float32Array(PULSE_COUNT).fill(5.5), 1),
  );
  geometry.setAttribute(
    "aActivation",
    new THREE.BufferAttribute(new Float32Array(PULSE_COUNT).fill(1), 1),
  );
  return geometry;
};

/**
 * Signal pulses start at the inputs (camera, wheel data) and travel outward
 * through the graph, lighting up the nodes they reach.
 */
export const createNetworkSimulation = (seed = 11): NetworkSimulation => {
  const graph = createNeuralGraph();
  const random = createRandom(seed);
  const nodeGeometry = createNodeGeometry(graph);
  const { geometry: lineGeometry, owners } = createLineGeometry(graph);
  const pulseGeometry = createPulseGeometry();
  const activation = new Float32Array(graph.nodes.length);

  const sourceEdges = graph.sources.flatMap((source) => graph.outgoing[source]);
  const pulses: Pulse[] = Array.from({ length: PULSE_COUNT }, (_, i) => ({
    edge: sourceEdges[i % sourceEdges.length] ?? 0,
    t: random() * -1.5, // stagger start times
    speed: 0.55 + random() * 0.5,
  }));

  const pickFrom = <T>(items: T[]) => items[Math.floor(random() * items.length)];

  const restartAtSource = (pulse: Pulse) => {
    pulse.edge = pickFrom(graph.outgoing[pickFrom(graph.sources)]) ?? pulse.edge;
    pulse.t = 0;
  };

  const advancePulse = (pulse: Pulse, delta: number) => {
    const edge = graph.edges[pulse.edge];
    pulse.t += (delta * pulse.speed) / Math.max(edge.length, 0.2);
    if (pulse.t < 1) return;
    activation[edge.to] = 1;
    const next = graph.outgoing[edge.to];
    if (next.length === 0 || random() < 0.12) {
      restartAtSource(pulse);
      return;
    }
    pulse.edge = pickFrom(next);
    pulse.t = 0;
  };

  const point = new THREE.Vector3();
  const pulsePositions = pulseGeometry.getAttribute("position") as THREE.BufferAttribute;
  const nodeActivation = nodeGeometry.getAttribute("aActivation") as THREE.BufferAttribute;
  const lineActivation = lineGeometry.getAttribute("aActivation") as THREE.BufferAttribute;

  const step = (delta: number) => {
    const decay = Math.exp(-delta * 2.2);
    for (let i = 0; i < activation.length; i += 1) activation[i] *= decay;

    pulses.forEach((pulse, i) => {
      advancePulse(pulse, delta);
      if (pulse.t < 0) {
        pulsePositions.setXYZ(i, 0, -50, 0); // waiting to start: parked out of view
        return;
      }
      const edge = graph.edges[pulse.edge];
      if (pulse.t < 0.05) activation[edge.from] = Math.max(activation[edge.from], 0.8);
      pointOnEdge(edge, pulse.t, point);
      pulsePositions.setXYZ(i, point.x, point.y, point.z);
    });
    pulsePositions.needsUpdate = true;

    (nodeActivation.array as Float32Array).set(activation);
    nodeActivation.needsUpdate = true;

    const lineArray = lineActivation.array as Float32Array;
    for (let v = 0; v < owners.length; v += 1) lineArray[v] = activation[owners[v]];
    lineActivation.needsUpdate = true;
  };

  // Pre-run so the very first frame already shows a living network.
  for (let k = 0; k < WARM_UP_STEPS; k += 1) step(1 / 60);

  return { nodeGeometry, lineGeometry, pulseGeometry, step };
};
