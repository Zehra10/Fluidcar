"use client";

import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { HomePageContent } from "@/content/schema";
import { MOTION_OK, gsap, useGSAP } from "@/animation/gsap";
import { cn } from "@/lib/cn";
import { createIllustrativeSignals, type SignalChannel } from "./illustrativeSignals";

type ShadowModeContent = HomePageContent["shadowMode"];

const WIDTH = 800;
const HEIGHT = 300;
const PAD = { top: 28, right: 20, bottom: 32, left: 20 };
const PLOT_W = WIDTH - PAD.left - PAD.right;
const PLOT_H = HEIGHT - PAD.top - PAD.bottom;

const toPath = (values: number[], [min, max]: readonly [number, number]) =>
  values
    .map((value, i) => {
      const x = PAD.left + (i / (values.length - 1)) * PLOT_W;
      const y = PAD.top + (1 - (value - min) / (max - min)) * PLOT_H;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

const valueToY = (value: number, [min, max]: readonly [number, number]) =>
  PAD.top + (1 - (value - min) / (max - min)) * PLOT_H;

type ShadowModeChartProps = Pick<
  ShadowModeContent,
  "channels" | "humanLabel" | "modelLabel" | "disclaimer"
>;

export const ShadowModeChart = ({
  channels,
  humanLabel,
  modelLabel,
  disclaimer,
}: ShadowModeChartProps) => {
  const scope = useRef<HTMLDivElement>(null);
  const [channel, setChannel] = useState<SignalChannel>(channels[0]?.id ?? "steering");
  const [cursor, setCursor] = useState<number | null>(null);

  const signals = useMemo(() => createIllustrativeSignals(channel), [channel]);
  const humanPath = useMemo(() => toPath(signals.human, signals.range), [signals]);
  const modelPath = useMemo(() => toPath(signals.model, signals.range), [signals]);

  // Draw the traces left-to-right when the chart enters view and on channel change.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-chart-reveal]",
          { attr: { width: 0 } },
          {
            attr: { width: WIDTH },
            duration: 1.6,
            ease: "power2.inOut",
            scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope, dependencies: [channel], revertOnUpdate: true },
  );

  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * WIDTH;
    const ratio = (x - PAD.left) / PLOT_W;
    setCursor(ratio < 0 || ratio > 1 ? null : Math.round(ratio * (signals.human.length - 1)));
  };

  const cursorX = cursor === null ? 0 : PAD.left + (cursor / (signals.human.length - 1)) * PLOT_W;
  const zeroY = channel === "steering" ? valueToY(0, signals.range) : null;
  const clipId = `chart-clip-${channel}`;

  return (
    <div ref={scope}>
      <div role="group" aria-label="Choose signal" className="flex flex-wrap gap-2">
        {channels.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === channel}
            onClick={() => setChannel(item.id)}
            className={cn(
              "min-h-10 rounded-full border px-4 text-sm transition-colors duration-200",
              item.id === channel
                ? "border-fg/50 bg-fg text-ink"
                : "border-line-strong text-fg-muted hover:text-fg",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <figure className="mt-5">
        <div className="border-line bg-ink relative overflow-hidden rounded-2xl border">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="block h-auto w-full touch-pan-y"
            role="img"
            aria-label={`Illustrative ${channel} comparison: solid line is the human driver's actual input, dashed line is the model's predicted action. Synthetic data.`}
            onPointerMove={onPointerMove}
            onPointerLeave={() => setCursor(null)}
          >
            <defs>
              <clipPath id={clipId}>
                <rect data-chart-reveal x="0" y="0" width={WIDTH} height={HEIGHT} />
              </clipPath>
            </defs>

            {[0.25, 0.5, 0.75].map((f) => (
              <line
                key={f}
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={PAD.top + f * PLOT_H}
                y2={PAD.top + f * PLOT_H}
                className="stroke-line"
              />
            ))}
            {zeroY !== null ? (
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={zeroY}
                y2={zeroY}
                className="stroke-line-strong"
              />
            ) : null}

            <text
              x={WIDTH - PAD.right}
              y={18}
              textAnchor="end"
              className="fill-pending font-mono text-[11px] tracking-[0.16em]"
            >
              ILLUSTRATIVE · SYNTHETIC DATA
            </text>
            <text
              x={PAD.left}
              y={HEIGHT - 10}
              className="fill-fg-subtle font-mono text-[11px] tracking-[0.12em]"
            >
              TIME →
            </text>

            <g clipPath={`url(#${clipId})`}>
              <path
                d={humanPath}
                fill="none"
                strokeWidth={2.75}
                strokeLinejoin="round"
                className="stroke-human"
              />
              <path
                d={modelPath}
                fill="none"
                strokeWidth={2}
                strokeDasharray="7 6"
                strokeLinejoin="round"
                className="stroke-signal"
              />
            </g>

            {cursor !== null ? (
              <g>
                <line
                  x1={cursorX}
                  x2={cursorX}
                  y1={PAD.top}
                  y2={HEIGHT - PAD.bottom}
                  className="stroke-fg-subtle"
                />
                <circle
                  cx={cursorX}
                  cy={valueToY(signals.human[cursor], signals.range)}
                  r={5}
                  className="fill-human"
                />
                <circle
                  cx={cursorX}
                  cy={valueToY(signals.model[cursor], signals.range)}
                  r={5}
                  className="fill-ink stroke-signal"
                  strokeWidth={2}
                />
              </g>
            ) : null}
          </svg>
        </div>

        <figcaption className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-fg flex items-center gap-2.5">
              <svg width="28" height="6" aria-hidden>
                <line x1="0" y1="3" x2="28" y2="3" strokeWidth="2.75" className="stroke-human" />
              </svg>
              {humanLabel}
            </span>
            <span className="text-fg flex items-center gap-2.5">
              <svg width="28" height="6" aria-hidden>
                <line
                  x1="0"
                  y1="3"
                  x2="28"
                  y2="3"
                  strokeWidth="2"
                  strokeDasharray="7 5"
                  className="stroke-signal"
                />
              </svg>
              {modelLabel}
            </span>
          </span>
        </figcaption>
        <p className="border-pending/30 bg-pending/[0.05] text-pending mt-4 rounded-lg border px-3.5 py-2.5 text-sm">
          {disclaimer}
        </p>
      </figure>
    </div>
  );
};
