"use client";

import { useRef, useState } from "react";
import type { HomePageContent } from "@/content/schema";
import { DESKTOP, MOTION_OK, gsap, useGSAP } from "@/animation/gsap";
import { cn } from "@/lib/cn";
import { PIPELINE_STEPS, PipelineDiagram, type PipelineStepId } from "./PipelineDiagram";

type Step = HomePageContent["howItWorks"]["steps"][number];

const isPipelineStep = (id: string): id is PipelineStepId =>
  (PIPELINE_STEPS as readonly string[]).includes(id);

/**
 * On wide screens with motion allowed, the panel pins and scrolling steps
 * through the pipeline. Everywhere else it is a plain, fully visible list.
 */
export const PipelineStepper = ({ steps }: { steps: Step[] }) => {
  const scope = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        setActiveIndex(0);
        const trigger = gsap.timeline({
          scrollTrigger: {
            trigger: panel.current,
            start: "center center+=32", // offset for the fixed header
            end: `+=${steps.length * 65}%`,
            pin: true,
            scrub: true,
            onUpdate: ({ progress }) =>
              setActiveIndex(Math.min(steps.length - 1, Math.floor(progress * steps.length))),
          },
        });
        trigger.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, ease: "none" });
        return () => setActiveIndex(null);
      });
      return () => mm.revert();
    },
    { scope, dependencies: [steps.length] },
  );

  const activeId = activeIndex === null ? null : steps[activeIndex]?.id;
  const activeStep = activeId && isPipelineStep(activeId) ? activeId : null;

  return (
    <div ref={scope}>
      <div
        ref={panel}
        className="grid items-center gap-12 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1fr_1.1fr] lg:gap-20"
      >
        <div className="relative">
          <div aria-hidden className="bg-line absolute top-0 bottom-0 left-0 hidden w-px lg:block">
            <div data-progress className="bg-signal h-full w-full origin-top scale-y-0" />
          </div>
          <ol className="flex flex-col gap-2 lg:pl-8">
            {steps.map((step, index) => {
              const isCurrent = activeIndex === null || activeIndex === index;
              return (
                <li
                  key={step.id}
                  aria-current={activeIndex === index ? "step" : undefined}
                  className={cn(
                    "rounded-2xl border px-5 py-4 transition-[opacity,border-color,background-color] duration-500",
                    isCurrent ? "opacity-100" : "opacity-45",
                    activeIndex === index ? "border-signal/40 bg-signal-dim" : "border-transparent",
                  )}
                >
                  <p className="text-signal font-mono text-xs tracking-[0.14em] uppercase">
                    {step.label}
                  </p>
                  <h3 className="text-fg mt-2 text-lg font-medium">{step.title}</h3>
                  {/* While pinned, only the active step shows its description. */}
                  <div
                    className={cn(
                      "ease-out-quart grid transition-[grid-template-rows] duration-500",
                      isCurrent ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <p className="text-fg-muted overflow-hidden pt-1.5 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="border-line bg-graphite-950 rounded-3xl border p-4 sm:p-8 lg:order-none">
          <PipelineDiagram activeStep={activeStep} />
        </div>
      </div>
    </div>
  );
};
