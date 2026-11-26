"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { HeroPoster } from "./HeroPoster";

const HeroCanvas = dynamic(() => import("@/three/HeroCanvas"), { ssr: false });

const detectWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
};

let webglSupport: boolean | undefined;
const getWebGLSupport = () => (webglSupport ??= detectWebGL());
const subscribeNever = () => () => {};

type HeroVisualProps = { className?: string };

export const HeroVisual = ({ className }: HeroVisualProps) => {
  const container = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInView(container);
  const hasWebGL = useSyncExternalStore(subscribeNever, getWebGLSupport, () => false);
  const [ready, setReady] = useState(false);

  return (
    <div ref={container} className={cn("pointer-events-none", className)} aria-hidden>
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center px-6 transition-opacity duration-700 lg:justify-end lg:pr-[6%] lg:pl-[42%]",
          ready ? "opacity-0" : "opacity-100",
        )}
      >
        <div className="w-full max-w-3xl">
          <HeroPoster />
        </div>
      </div>
      {hasWebGL ? (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <HeroCanvas animate={inView && !reducedMotion} onReady={() => setReady(true)} />
        </div>
      ) : null}
    </div>
  );
};
