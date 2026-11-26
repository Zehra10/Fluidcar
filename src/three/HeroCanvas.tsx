"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { HeroScene } from "./HeroScene";

type HeroCanvasProps = {
  /** False for reduced motion or when the hero is off-screen. */
  animate: boolean;
  onReady: () => void;
};

const MAX_DPR = 1.75;

const HeroCanvas = ({ animate, onReady }: HeroCanvasProps) => {
  const [dpr, setDpr] = useState(() =>
    Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio, MAX_DPR),
  );

  return (
    <Canvas
      dpr={dpr}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [7.1, 2.25, 8.5], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        requestAnimationFrame(onReady);
      }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} flipflops={2} />
      <HeroScene animate={animate} pixelRatio={dpr} />
    </Canvas>
  );
};

export default HeroCanvas;
