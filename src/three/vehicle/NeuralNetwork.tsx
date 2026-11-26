"use client";

import { useMemo, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createNetworkSimulation } from "./networkSimulation";

const SIGNAL = new THREE.Color("#6cc8ff");

const pointVertex = /* glsl */ `
  attribute float aActivation;
  attribute float aSize;
  uniform float uPixelRatio;
  uniform float uViewScale;
  varying float vActivation;
  void main() {
    vActivation = aActivation;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (1.0 + aActivation * 1.4) * uPixelRatio * uViewScale * (8.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const pointFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uBase;
  varying float vActivation;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.0, d);
    float core = smoothstep(0.18, 0.0, d);
    vec3 color = mix(uColor, vec3(1.0), core * (0.35 + vActivation * 0.5));
    gl_FragColor = vec4(color, disc * (uBase + vActivation * (1.0 - uBase)));
  }
`;

const lineVertex = /* glsl */ `
  attribute float aActivation;
  varying float vActivation;
  void main() {
    vActivation = aActivation;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vActivation;
  void main() {
    gl_FragColor = vec4(uColor, 0.1 + vActivation * 0.6);
  }
`;

type NeuralNetworkProps = { animate: boolean; pixelRatio: number };

export const NeuralNetwork = ({ animate, pixelRatio }: NeuralNetworkProps) => {
  const [simulation] = useState(() => createNetworkSimulation());
  const viewHeight = useThree((state) => state.size.height);
  // Point sizes are in pixels; keep them proportional to how large the car is drawn.
  const viewScale = Math.min(1.2, Math.max(0.45, viewHeight / 820));

  const uniforms = useMemo(() => {
    const shared = { uPixelRatio: { value: pixelRatio }, uViewScale: { value: viewScale } };
    return {
      nodes: { ...shared, uColor: { value: SIGNAL }, uBase: { value: 0.55 } },
      pulses: { ...shared, uColor: { value: SIGNAL }, uBase: { value: 1 } },
      lines: { uColor: { value: SIGNAL } },
    };
  }, [pixelRatio, viewScale]);

  useFrame((_, delta) => {
    if (animate) simulation.step(Math.min(delta, 1 / 30));
  });

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

  return (
    <group>
      <lineSegments geometry={simulation.lineGeometry}>
        <shaderMaterial
          vertexShader={lineVertex}
          fragmentShader={lineFragment}
          uniforms={uniforms.lines}
          {...additive}
        />
      </lineSegments>
      <points geometry={simulation.nodeGeometry}>
        <shaderMaterial
          vertexShader={pointVertex}
          fragmentShader={pointFragment}
          uniforms={uniforms.nodes}
          {...additive}
        />
      </points>
      <points geometry={simulation.pulseGeometry}>
        <shaderMaterial
          vertexShader={pointVertex}
          fragmentShader={pointFragment}
          uniforms={uniforms.pulses}
          {...additive}
        />
      </points>
    </group>
  );
};
