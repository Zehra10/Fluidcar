"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const BASE_POSITION = new THREE.Vector3(7.1, 2.25, 8.5);
const TARGET = new THREE.Vector3(0.1, 0.62, 0);
const DESKTOP_WIDTH = 1024;

type CameraRigProps = { animate: boolean };

/**
 * Frames the vehicle, shifts it right on wide layouts (text sits on the left),
 * and adds subtle pointer parallax and a scroll-linked drift.
 */
export const CameraRig = ({ animate }: CameraRigProps) => {
  const getThree = useThree((state) => state.get);
  const size = useThree((state) => state.size);
  const pointer = useRef({ x: 0, y: 0 });
  const current = useRef(BASE_POSITION.clone());
  const desired = useRef(new THREE.Vector3());
  const distanceScale = useRef(1);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const { camera } = getThree();
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const isWide = size.width >= DESKTOP_WIDTH;
    if (isWide) {
      camera.setViewOffset(
        size.width,
        size.height,
        -size.width * 0.215,
        0,
        size.width,
        size.height,
      );
    } else {
      camera.clearViewOffset();
    }
    camera.fov = isWide ? 30 : 34;
    // Narrow layouts give the car its own block, so frame it tighter.
    distanceScale.current = isWide ? 1 : 0.62;
    camera.updateProjectionMatrix();
  }, [getThree, size]);

  useFrame(({ camera }, delta) => {
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    const px = animate ? pointer.current.x : 0;
    const py = animate ? pointer.current.y : 0;
    desired.current
      .copy(BASE_POSITION)
      .sub(TARGET)
      .multiplyScalar(distanceScale.current)
      .add(TARGET)
      .add({ x: -px * 0.45 - scroll * 0.8, y: py * 0.25 + scroll * 0.9, z: px * 0.35 });
    const ease = animate ? 1 - Math.exp(-delta * 2.5) : 1;
    current.current.lerp(desired.current, ease);
    camera.position.copy(current.current);
    camera.lookAt(TARGET);
  });

  return null;
};
