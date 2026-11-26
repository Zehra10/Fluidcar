"use client";

import { useRef, type ReactNode } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, MOTION_OK, useGSAP } from "@/animation/gsap";

gsap.registerPlugin(SplitText);

/** Staggered entrance for the hero copy. Static when motion is reduced. */
export const HeroIntro = ({ children }: { children: ReactNode }) => {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-hero-title]", { type: "lines", mask: "lines" });
        const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
        timeline
          .from(split.lines, { yPercent: 105, duration: 1.1, stagger: 0.09 })
          .from("[data-hero-fade]", { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.08 }, "-=0.7");
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
};
