/**
 * Procedural vehicle definition shared by the 3D body and the static SVG poster.
 *
 * A generic, stylised four-door saloon/fastback, not modelled on any real
 * production car. Units are metres-ish: the car is 4.6 long, x runs from rear
 * (-2.3) to front (+2.3), y is height above the ground.
 */

type Point = readonly [x: number, y: number];

export const VEHICLE_LENGTH = 4.6;
export const HALF_LENGTH = VEHICLE_LENGTH / 2;
export const WHEEL_RADIUS = 0.35;
export const WHEELBASE_HALF = 1.42;
export const TRACK_HALF = 0.84;

/** Upper silhouette: tail → boot → rear screen → roof → windscreen → bonnet → nose. */
const TOP_LINE: readonly Point[] = [
  [-2.3, 0.6],
  [-2.26, 0.8],
  [-2.12, 0.93],
  [-1.85, 0.98],
  [-1.5, 1.02],
  [-1.05, 1.22],
  [-0.6, 1.36],
  [-0.1, 1.4],
  [0.35, 1.37],
  [0.7, 1.2],
  [1.0, 1.0],
  [1.45, 0.92],
  [1.9, 0.83],
  [2.18, 0.72],
  [2.3, 0.55],
];

/** Lower silhouette (sill / underbody line). */
const BOTTOM_LINE: readonly Point[] = [
  [-2.3, 0.4],
  [-2.15, 0.28],
  [-1.6, 0.21],
  [1.6, 0.2],
  [2.15, 0.25],
  [2.3, 0.38],
];

/** Plan-view half width. */
const HALF_WIDTH: readonly Point[] = [
  [-2.3, 0.6],
  [-2.2, 0.82],
  [-1.9, 0.92],
  [-1.2, 0.95],
  [1.0, 0.95],
  [1.8, 0.92],
  [2.15, 0.84],
  [2.3, 0.6],
];

/** Monotone cubic (Fritsch–Carlson) interpolation through sorted points. */
const createMonotoneCurve = (points: readonly Point[]) => {
  const n = points.length;
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const slopes = xs.slice(0, -1).map((x, i) => (ys[i + 1] - ys[i]) / (xs[i + 1] - x));
  const tangents = xs.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === n - 1) return slopes[n - 2];
    const a = slopes[i - 1];
    const b = slopes[i];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i += 1;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * tangents[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * tangents[i + 1]
    );
  };
};

export const topAt = createMonotoneCurve(TOP_LINE);
export const bottomAt = createMonotoneCurve(BOTTOM_LINE);
export const halfWidthAt = createMonotoneCurve(HALF_WIDTH);

/** Height of the window line (beltline) along the car. */
export const beltlineAt = (x: number) => 0.99 + 0.035 * Math.max(0, -x - 0.2);

export const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

/** Glasshouse narrows above the beltline ("tumblehome"). */
export const tumblehomeAt = (y: number) => 1 - 0.27 * smoothstep(0.95, 1.42, y);

/** x-range of the glasshouse (rear screen base to windscreen base). */
export const GLASS_X_RANGE = [-1.48, 0.98] as const;

/** Side silhouette as an SVG path, in a viewBox of `0 0 1000 340`. */
export const silhouettePath = (samples = 96) => {
  const toSvg = (x: number, y: number) =>
    `${(((x + HALF_LENGTH) / VEHICLE_LENGTH) * 1000).toFixed(1)},${(320 - y * 200).toFixed(1)}`;
  const xs = Array.from(
    { length: samples + 1 },
    (_, i) => -HALF_LENGTH + (i / samples) * VEHICLE_LENGTH,
  );
  const top = xs.map((x) => toSvg(x, topAt(x)));
  const bottom = [...xs].reverse().map((x) => toSvg(x, bottomAt(x)));
  return `M${top.join(" L")} L${bottom.join(" L")} Z`;
};

/** Side-window outline as an SVG path, same viewBox as `silhouettePath`. */
export const windowPath = (samples = 48) => {
  const [x0, x1] = GLASS_X_RANGE;
  const inset = 0.06;
  const toSvg = (x: number, y: number) =>
    `${(((x + HALF_LENGTH) / VEHICLE_LENGTH) * 1000).toFixed(1)},${(320 - y * 200).toFixed(1)}`;
  const xs = Array.from(
    { length: samples + 1 },
    (_, i) => x0 + 0.12 + (i / samples) * (x1 - x0 - 0.3),
  );
  const top = xs.map((x) => toSvg(x, Math.max(beltlineAt(x) + 0.02, topAt(x) - inset)));
  const bottom = [...xs].reverse().map((x) => toSvg(x, beltlineAt(x) + 0.02));
  return `M${top.join(" L")} L${bottom.join(" L")} Z`;
};

export const wheelCentersSvg = () =>
  [-WHEELBASE_HALF, WHEELBASE_HALF].map((x) => ({
    cx: ((x + HALF_LENGTH) / VEHICLE_LENGTH) * 1000,
    cy: 320 - WHEEL_RADIUS * 200,
    r: WHEEL_RADIUS * 200,
  }));
