"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Vehicle } from "./vehicle/Vehicle";
import { NeuralNetwork } from "./vehicle/NeuralNetwork";
import { Road } from "./scene/Road";
import { CameraRig } from "./scene/CameraRig";
import { GroundShadow } from "./scene/GroundShadow";

type HeroSceneProps = { animate: boolean; pixelRatio: number };

export const HeroScene = ({ animate, pixelRatio }: HeroSceneProps) => (
  <>
    <CameraRig animate={animate} />

    {/* Studio-style reflections, generated locally (no HDR download). */}
    <Environment resolution={256} frames={1}>
      <Lightformer
        form="rect"
        intensity={2.2}
        position={[0, 6, 0]}
        rotation-x={Math.PI / 2}
        scale={[12, 3, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1.6}
        position={[-6, 2, 3]}
        rotation-y={Math.PI / 2}
        scale={[10, 0.6, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1.1}
        position={[6, 1.5, -2]}
        rotation-y={-Math.PI / 2}
        scale={[10, 0.4, 1]}
      />
      <Lightformer
        form="rect"
        intensity={0.8}
        color="#6cc8ff"
        position={[0, 1, -7]}
        scale={[14, 0.3, 1]}
      />
      <Lightformer form="ring" intensity={1.2} position={[4, 4, 6]} scale={2} />
    </Environment>

    <ambientLight intensity={0.15} />
    <directionalLight position={[4, 6, 3]} intensity={0.9} />

    <Vehicle animate={animate} />
    <NeuralNetwork animate={animate} pixelRatio={pixelRatio} />
    <Road animate={animate} />
    <GroundShadow />
  </>
);
