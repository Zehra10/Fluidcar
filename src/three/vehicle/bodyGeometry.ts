import * as THREE from "three";
import {
  GLASS_X_RANGE,
  HALF_LENGTH,
  beltlineAt,
  bottomAt,
  halfWidthAt,
  smoothstep,
  topAt,
  tumblehomeAt,
} from "./profile";

/** Signed power keeps the superellipse symmetric. */
const signedPow = (value: number, exponent: number) =>
  Math.sign(value) * Math.abs(value) ** exponent;

/** Superellipse exponent: lower = boxier cross-section. */
const SECTION_EXPONENT = 2 / 3.4;

/**
 * A point on the body surface.
 * @param x position along the car (-HALF_LENGTH rear … +HALF_LENGTH front)
 * @param phi angle around the cross-section (0 = right side, π/2 = top, π = left side)
 */
export const surfacePoint = (x: number, phi: number, target = new THREE.Vector3()) => {
  const top = topAt(x);
  const bottom = bottomAt(x);
  const centerY = (top + bottom) / 2;
  const halfHeight = (top - bottom) / 2;
  const y = centerY + halfHeight * signedPow(Math.sin(phi), SECTION_EXPONENT);
  const z = halfWidthAt(x) * tumblehomeAt(y) * signedPow(Math.cos(phi), SECTION_EXPONENT);
  return target.set(x, y, z);
};

const STATIONS = 180;
const RING = 96;

const BODY_COLOR = new THREE.Color("#4a525d");
const GLASS_COLOR = new THREE.Color("#06080b");

/** Blend factor 0 (paint) … 1 (glass) for a body vertex. */
const glassAmount = (x: number, y: number, normal: THREE.Vector3) => {
  const [rearX, frontX] = GLASS_X_RANGE;
  const alongGlasshouse =
    smoothstep(rearX, rearX + 0.08, x) * (1 - smoothstep(frontX - 0.08, frontX, x));
  const aboveBelt = smoothstep(beltlineAt(x) + 0.005, beltlineAt(x) + 0.03, y);
  const isRoofPanel = normal.y > 0.9 && x > -0.8 && x < 0.42;
  return alongGlasshouse * aboveBelt * (isRoofPanel ? 0 : 1);
};

export const createBodyGeometry = () => {
  const positions: number[] = [];
  const indices: number[] = [];
  const point = new THREE.Vector3();

  for (let i = 0; i <= STATIONS; i += 1) {
    // Cosine spacing packs more stations near the nose and tail.
    const x = -HALF_LENGTH * Math.cos((i / STATIONS) * Math.PI);
    for (let j = 0; j < RING; j += 1) {
      surfacePoint(x, (j / RING) * Math.PI * 2, point);
      positions.push(point.x, point.y, point.z);
    }
  }

  for (let i = 0; i < STATIONS; i += 1) {
    for (let j = 0; j < RING; j += 1) {
      const a = i * RING + j;
      const b = i * RING + ((j + 1) % RING);
      const c = (i + 1) * RING + j;
      const d = (i + 1) * RING + ((j + 1) % RING);
      indices.push(a, c, b, b, c, d);
    }
  }

  // Close the nose and tail with a small fan each.
  const addCap = (station: number, flip: boolean) => {
    const x = -HALF_LENGTH * Math.cos((station / STATIONS) * Math.PI);
    const centerIndex = positions.length / 3;
    positions.push(x, (topAt(x) + bottomAt(x)) / 2, 0);
    for (let j = 0; j < RING; j += 1) {
      const a = station * RING + j;
      const b = station * RING + ((j + 1) % RING);
      if (flip) indices.push(centerIndex, a, b);
      else indices.push(centerIndex, b, a);
    }
  };
  addCap(0, true);
  addCap(STATIONS, false);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const normals = geometry.getAttribute("normal");
  const colors = new Float32Array(positions.length);
  const normal = new THREE.Vector3();
  const color = new THREE.Color();
  for (let v = 0; v < positions.length / 3; v += 1) {
    normal.fromBufferAttribute(normals, v);
    const amount = glassAmount(positions[v * 3], positions[v * 3 + 1], normal);
    color.copy(BODY_COLOR).lerp(GLASS_COLOR, amount);
    color.toArray(colors, v * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  return geometry;
};

/**
 * Engineering contour lines: cross-sections along the car plus a few
 * longitudinal feature lines, slightly offset from the surface.
 */
export const createContourGeometry = () => {
  const positions: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const offset = 1.004;

  const pushSegment = (p: THREE.Vector3, q: THREE.Vector3) => {
    positions.push(p.x, p.y * offset, p.z * offset, q.x, q.y * offset, q.z * offset);
  };

  const sections = 26;
  const sectionSamples = 72;
  for (let i = 1; i < sections; i += 1) {
    const x = -HALF_LENGTH + (i / sections) * HALF_LENGTH * 2;
    for (let j = 0; j < sectionSamples; j += 1) {
      surfacePoint(x, (j / sectionSamples) * Math.PI * 2, a);
      surfacePoint(x, ((j + 1) / sectionSamples) * Math.PI * 2, b);
      pushSegment(a, b);
    }
  }

  const featureAngles = [0.12, 0.55, Math.PI / 2, Math.PI - 0.55, Math.PI - 0.12];
  const lengthSamples = 120;
  featureAngles.forEach((phi) => {
    for (let i = 0; i < lengthSamples; i += 1) {
      const x0 = -HALF_LENGTH * 0.985 + (i / lengthSamples) * HALF_LENGTH * 1.97;
      const x1 = -HALF_LENGTH * 0.985 + ((i + 1) / lengthSamples) * HALF_LENGTH * 1.97;
      surfacePoint(x0, phi, a);
      surfacePoint(x1, phi, b);
      pushSegment(a, b);
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
};
