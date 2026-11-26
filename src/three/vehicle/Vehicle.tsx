"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createBodyGeometry, createContourGeometry } from "./bodyGeometry";
import { HALF_LENGTH, TRACK_HALF, WHEELBASE_HALF, WHEEL_RADIUS, topAt } from "./profile";

const SIGNAL = new THREE.Color("#6cc8ff");

const contourVertex = /* glsl */ `
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// A slow scan sweeps along the car, brightening the engineering contours it passes.
const contourFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uHalfLength;
  varying vec3 vPosition;
  void main() {
    float sweep = mod(uTime * 0.55, 2.0 * uHalfLength + 2.4) - uHalfLength - 1.2;
    float band = exp(-pow((vPosition.x - sweep) * 3.2, 2.0));
    float alpha = 0.045 + band * 0.55;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

type VehicleProps = { animate: boolean };

const Wheel = ({ position }: { position: [number, number, number] }) => {
  const side = Math.sign(position[2]);
  return (
    <group position={position} userData={{ wheel: true }}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[WHEEL_RADIUS, WHEEL_RADIUS, 0.25, 48, 1]} />
        <meshStandardMaterial color="#0b0d10" roughness={0.85} metalness={0.05} />
      </mesh>
      <group position={[0, 0, side * 0.128]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[WHEEL_RADIUS * 0.7, WHEEL_RADIUS * 0.7, 0.01, 48]} />
          <meshPhysicalMaterial color="#5b636d" metalness={0.9} roughness={0.3} />
        </mesh>
        {Array.from({ length: 5 }, (_, k) => (
          <mesh key={k} rotation={[0, (k / 5) * Math.PI * 2, 0]} position={[0, side * 0.008, 0]}>
            <boxGeometry args={[0.035, 0.012, WHEEL_RADIUS * 1.3]} />
            <meshPhysicalMaterial color="#a7b0ba" metalness={1} roughness={0.22} />
          </mesh>
        ))}
        <mesh position={[0, side * 0.012, 0]}>
          <torusGeometry args={[WHEEL_RADIUS * 0.7, 0.008, 8, 64]} />
          <meshBasicMaterial color={SIGNAL} transparent opacity={0.55} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

export const Vehicle = ({ animate }: VehicleProps) => {
  const bodyGeometry = useMemo(() => createBodyGeometry(), []);
  const contourGeometry = useMemo(() => createContourGeometry(), []);
  const wheelsRef = useRef<THREE.Group>(null);
  const contourMaterial = useRef<THREE.ShaderMaterial>(null);
  const contourUniforms = useMemo(
    () => ({
      uTime: { value: 2.2 },
      uColor: { value: SIGNAL },
      uHalfLength: { value: HALF_LENGTH },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (!animate) return;
    if (contourMaterial.current) contourMaterial.current.uniforms.uTime.value += delta;
    wheelsRef.current?.children.forEach((wheel) => {
      wheel.rotation.z -= delta * 1.6;
    });
  });

  const frontLampY = topAt(2.18) - 0.06;
  const rearLampY = topAt(-2.2) - 0.05;

  return (
    <group>
      <mesh geometry={bodyGeometry} castShadow>
        <meshPhysicalMaterial
          vertexColors
          metalness={0.55}
          roughness={0.32}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.15}
        />
      </mesh>

      <lineSegments geometry={contourGeometry}>
        <shaderMaterial
          ref={contourMaterial}
          vertexShader={contourVertex}
          fragmentShader={contourFragment}
          uniforms={contourUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Light signatures: a slim front light bar and a full-width rear lamp. */}
      <mesh position={[2.205, frontLampY, 0]}>
        <boxGeometry args={[0.03, 0.022, 1.15]} />
        <meshBasicMaterial color="#eaf6ff" toneMapped={false} />
      </mesh>
      <mesh position={[-2.255, rearLampY, 0]}>
        <boxGeometry args={[0.03, 0.03, 1.3]} />
        <meshBasicMaterial color="#ff3b3b" toneMapped={false} />
      </mesh>

      <group ref={wheelsRef}>
        {[-1, 1].flatMap((side) =>
          [-1, 1].map((end) => (
            <Wheel
              key={`${side}-${end}`}
              position={[end * WHEELBASE_HALF, WHEEL_RADIUS, side * TRACK_HALF]}
            />
          )),
        )}
      </group>
    </group>
  );
};
