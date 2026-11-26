"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const roadVertex = /* glsl */ `
  varying vec2 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// Faint engineering grid, scrolling lane markings and a forward "perception" scan
// in front of the vehicle, all fading out with distance.
const roadFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uLine;
  uniform vec3 uSignal;
  varying vec2 vWorld;

  float gridLine(float coord, float spacing, float width) {
    float d = abs(fract(coord / spacing - 0.5) - 0.5) * spacing;
    return 1.0 - smoothstep(0.0, width, d);
  }

  void main() {
    float travel = uTime * 2.4;
    vec2 p = vWorld;
    float fade = exp(-length(p * vec2(0.09, 0.16)));

    float grid = max(gridLine(p.x + travel, 1.0, 0.012), gridLine(p.y, 1.0, 0.012)) * 0.11;

    float laneZ = abs(abs(p.y) - 1.85);
    float lane = (1.0 - smoothstep(0.03, 0.06, laneZ)) * step(0.45, fract((p.x + travel) / 2.2));
    lane *= 0.42;

    float coneHalf = (p.x - 2.2) * 0.45;
    float inCone = step(2.4, p.x) * (1.0 - smoothstep(coneHalf - 0.25, coneHalf, abs(p.y)));
    float scan = smoothstep(0.92, 1.0, fract(p.x * 0.7 - uTime * 0.9));
    float perception = inCone * (0.05 + scan * 0.3) * (1.0 - smoothstep(5.0, 11.0, p.x));

    // Soft studio light pool under the vehicle so its shadow reads.
    float pool = exp(-dot(p * vec2(0.3, 0.55), p * vec2(0.3, 0.55))) * 0.09;

    vec3 color = (uLine * (grid + lane + pool) + uSignal * perception) / max(grid + lane + pool + perception, 0.0001);
    float alpha = (grid + lane + pool + perception) * fade;
    gl_FragColor = vec4(color, alpha);
  }
`;

export const Road = ({ animate }: { animate: boolean }) => {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 1.3 },
      uLine: { value: new THREE.Color("#c9d3de") },
      uSignal: { value: new THREE.Color("#6cc8ff") },
    }),
    [],
  );

  const material = useRef<THREE.ShaderMaterial>(null);

  useFrame((_, delta) => {
    if (animate && material.current) material.current.uniforms.uTime.value += delta;
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
      <planeGeometry args={[60, 30]} />
      <shaderMaterial
        ref={material}
        vertexShader={roadVertex}
        fragmentShader={roadFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
};
