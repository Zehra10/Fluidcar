"use client";

import { HALF_LENGTH } from "@/three/vehicle/profile";

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Two stacked elliptical falloffs: a tight contact core and a wide soft penumbra.
const fragment = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float wide = 1.0 - smoothstep(0.0, 1.0, length(p));
    float core = 1.0 - smoothstep(0.0, 0.62, length(p * vec2(1.0, 1.25)));
    gl_FragColor = vec4(0.0, 0.0, 0.0, wide * 0.55 + core * 0.4);
  }
`;

/** Cheap baked-style soft shadow that grounds the vehicle. */
export const GroundShadow = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} renderOrder={1}>
    <planeGeometry args={[HALF_LENGTH * 2 + 1.6, 3.2]} />
    <shaderMaterial
      vertexShader={vertex}
      fragmentShader={fragment}
      transparent
      depthWrite={false}
    />
  </mesh>
);
