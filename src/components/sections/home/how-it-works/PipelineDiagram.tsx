import { cn } from "@/lib/cn";

/** Diagram groups, in step order. Must match the step ids in the content. */
export const PIPELINE_STEPS = ["sense", "model", "edge", "predict", "compare"] as const;
export type PipelineStepId = (typeof PIPELINE_STEPS)[number];

type PipelineDiagramProps = {
  /** Highlighted step; `null` shows every part at full strength. */
  activeStep: PipelineStepId | null;
  className?: string;
};

const NEURONS: [number, number][] = [
  [205, 214],
  [245, 192],
  [250, 240],
  [290, 208],
  [300, 250],
  [335, 194],
  [342, 236],
  [380, 216],
];

const SYNAPSES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 5],
  [3, 6],
  [4, 6],
  [5, 7],
  [6, 7],
  [1, 5],
  [4, 7],
];

const synapsePath = ([a, b]: [number, number]) => {
  const [x1, y1] = NEURONS[a];
  const [x2, y2] = NEURONS[b];
  return `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 14} ${x2} ${y2}`;
};

const Flow = ({ d, active }: { d: string; active: boolean }) => (
  <path
    d={d}
    fill="none"
    strokeWidth={1.5}
    strokeDasharray="4 6"
    className={cn(
      "stroke-signal transition-opacity duration-500",
      active ? "animate-flow opacity-90" : "opacity-25",
    )}
  />
);

export const PipelineDiagram = ({ activeStep, className }: PipelineDiagramProps) => {
  const stepIndex =
    activeStep === null ? PIPELINE_STEPS.length : PIPELINE_STEPS.indexOf(activeStep);
  const isActive = (step: PipelineStepId) => activeStep === null || activeStep === step;
  const isReached = (step: PipelineStepId) => PIPELINE_STEPS.indexOf(step) <= stepIndex;

  const groupClass = (step: PipelineStepId) =>
    cn(
      "transition-opacity duration-500",
      isActive(step) ? "opacity-100" : isReached(step) ? "opacity-60" : "opacity-25",
    );
  const boxClass = (step: PipelineStepId) =>
    cn(
      "fill-graphite-900 transition-[stroke] duration-500",
      isActive(step) ? "stroke-signal" : "stroke-graphite-600",
    );

  return (
    <svg
      viewBox="0 0 580 560"
      className={cn("h-auto w-full", className)}
      aria-hidden
      focusable="false"
    >
      {/* 01 Sense */}
      <g className={groupClass("sense")}>
        <rect x="40" y="20" width="220" height="64" rx="14" className={boxClass("sense")} />
        <circle cx="76" cy="52" r="11" fill="none" className="stroke-fg-muted" strokeWidth="1.5" />
        <circle cx="76" cy="52" r="4" className="fill-fg-muted" />
        <text x="100" y="57" className="fill-fg text-[15px]">
          Camera
        </text>
        <rect x="320" y="20" width="220" height="64" rx="14" className={boxClass("sense")} />
        <path
          d="M350 60 l10 -14 l10 8 l10 -12 l10 18"
          fill="none"
          className="stroke-fg-muted"
          strokeWidth="1.5"
        />
        <text x="398" y="57" className="fill-fg text-[15px]">
          Vehicle data
        </text>
      </g>
      <Flow d="M150 84 C150 120 250 120 270 150" active={isReached("model")} />
      <Flow d="M430 84 C430 120 330 120 310 150" active={isReached("model")} />

      {/* 03 Edge boundary (drawn first so the model sits on top) */}
      <g className={groupClass("edge")}>
        <rect
          x="110"
          y="128"
          width="360"
          height="186"
          rx="22"
          fill="none"
          strokeWidth="1.25"
          strokeDasharray="6 6"
          className={cn(
            "transition-[stroke] duration-500",
            isActive("edge") ? "stroke-signal" : "stroke-graphite-600",
          )}
        />
        <text
          x="290"
          y="302"
          textAnchor="middle"
          className="fill-fg-subtle font-mono text-[11px] tracking-[0.12em]"
        >
          IN-VEHICLE COMPUTE · LOCAL INFERENCE
        </text>
      </g>

      {/* 02 Model */}
      <g className={groupClass("model")}>
        <rect x="150" y="150" width="280" height="130" rx="16" className={boxClass("model")} />
        {SYNAPSES.map((synapse) => (
          <path
            key={synapse.join("-")}
            d={synapsePath(synapse)}
            fill="none"
            strokeWidth="1"
            className="stroke-signal/40"
          />
        ))}
        {NEURONS.map(([x, y], index) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="5"
            className="animate-neuron fill-signal"
            style={{ animationDelay: `${index * 0.37}s` }}
          />
        ))}
        <text x="170" y="174" className="fill-fg-muted font-mono text-[11px] tracking-[0.12em]">
          CfC NETWORK
        </text>
      </g>

      <Flow d="M290 314 L290 344" active={isReached("predict")} />

      {/* 04 Predict */}
      <g className={groupClass("predict")}>
        {["Steering", "Throttle", "Braking"].map((label, index) => (
          <g key={label} transform={`translate(${60 + index * 160} 344)`}>
            <rect width="140" height="48" rx="24" className={boxClass("predict")} />
            <text x="70" y="29" textAnchor="middle" className="fill-fg text-[14px]">
              {label}
            </text>
          </g>
        ))}
        <text
          x="290"
          y="414"
          textAnchor="middle"
          className="fill-fg-subtle font-mono text-[11px] tracking-[0.12em]"
        >
          PREDICTED ACTIONS
        </text>
      </g>

      <Flow d="M290 424 L290 456" active={isReached("compare")} />

      {/* 05 Compare (with human input) */}
      <g className={groupClass("compare")}>
        <rect x="70" y="456" width="440" height="84" rx="16" className={boxClass("compare")} />
        <line x1="100" y1="486" x2="140" y2="486" strokeWidth="2.5" className="stroke-human" />
        <text x="152" y="491" className="fill-fg text-[13px]">
          Human driver input
        </text>
        <line
          x1="100"
          y1="514"
          x2="140"
          y2="514"
          strokeWidth="2"
          strokeDasharray="6 5"
          className="stroke-signal"
        />
        <text x="152" y="519" className="fill-fg text-[13px]">
          Model prediction
        </text>
        <text
          x="482"
          y="506"
          textAnchor="end"
          className="fill-fg-subtle font-mono text-[11px] tracking-[0.1em]"
        >
          COMPARED · NOT SENT
        </text>
      </g>
    </svg>
  );
};
