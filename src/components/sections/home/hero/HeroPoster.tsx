import { silhouettePath, wheelCentersSvg, windowPath } from "@/three/vehicle/profile";

const BODY_PATH = silhouettePath();
const WINDOW_PATH = windowPath();
const WHEELS = wheelCentersSvg();

/**
 * Static vehicle silhouette shown before WebGL is ready, and permanently when
 * WebGL is unavailable. Generated from the same profile as the 3D body.
 */
export const HeroPoster = () => (
  <svg viewBox="-40 40 1080 320" className="h-full w-full" aria-hidden focusable="false">
    <defs>
      <linearGradient id="poster-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a424d" />
        <stop offset="1" stopColor="#14181d" />
      </linearGradient>
      <linearGradient id="poster-floor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6cc8ff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#6cc8ff" stopOpacity="0.5" />
        <stop offset="1" stopColor="#6cc8ff" stopOpacity="0" />
      </linearGradient>
    </defs>
    <ellipse cx="500" cy="322" rx="470" ry="14" fill="#000" opacity="0.6" />
    <path
      d={BODY_PATH}
      fill="url(#poster-body)"
      stroke="#6cc8ff"
      strokeOpacity="0.35"
      strokeWidth="1.2"
    />
    <path d={WINDOW_PATH} fill="#06080b" stroke="#6cc8ff" strokeOpacity="0.25" />
    {WHEELS.map((wheel) => (
      <g key={wheel.cx}>
        <circle cx={wheel.cx} cy={wheel.cy} r={wheel.r} fill="#0b0d10" />
        <circle
          cx={wheel.cx}
          cy={wheel.cy}
          r={wheel.r * 0.7}
          fill="none"
          stroke="#6cc8ff"
          strokeOpacity="0.5"
        />
      </g>
    ))}
    <line x1="0" y1="321" x2="1000" y2="321" stroke="url(#poster-floor)" strokeWidth="1" />
  </svg>
);
