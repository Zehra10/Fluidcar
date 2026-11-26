"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/animation/gsap";

type RevealProps = { children: ReactNode; className?: string };

/**
 * Fades and lifts every `[data-reveal]` descendant into view on scroll.
 * Content is fully visible without JS and with reduced motion.
 */
export const Reveal = ({ children, className }: RevealProps) => {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        items.forEach((item) => {
          gsap.from(item, {
            autoAlpha: 0,
            y: 28,
            duration: 1,
            scrollTrigger: { trigger: item, start: "top 88%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
};
