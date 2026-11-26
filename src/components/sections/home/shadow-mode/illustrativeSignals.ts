/**
 * SYNTHETIC, ILLUSTRATIVE SIGNALS. NOT FLUIDCAR DATA.
 *
 * Smooth hand-made curves that only demonstrate how a shadow-mode comparison
 * is read. They are generated from simple sine sums and do not come from any
 * vehicle, dataset or model.
 */

export type SignalChannel = "steering" | "throttle" | "brake";

export type SignalPair = { human: number[]; model: number[]; range: readonly [number, number] };

const SAMPLES = 240;
const DURATION = 20;
const MODEL_LAG = 0.22;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const steering = (t: number) =>
  0.55 * Math.sin(0.62 * t) + 0.22 * Math.sin(1.7 * t + 0.8) + 0.07 * Math.sin(4.1 * t);

const brake = (t: number) =>
  Math.max(
    0.8 * Math.max(0, Math.sin(0.48 * t - 1.3)) ** 6,
    0.45 * Math.max(0, Math.sin(0.9 * t + 2.2)) ** 10,
  );

const throttle = (t: number) =>
  clamp01(0.48 + 0.26 * Math.sin(0.5 * t + 0.4) + 0.1 * Math.sin(1.4 * t + 2) - 1.4 * brake(t));

const generators: Record<
  SignalChannel,
  { fn: (t: number) => number; range: readonly [number, number] }
> = {
  steering: { fn: steering, range: [-1, 1] },
  throttle: { fn: throttle, range: [-0.08, 1.08] },
  brake: { fn: brake, range: [-0.08, 1.08] },
};

const deviation = (t: number) => 0.035 * Math.sin(6.3 * t + 1.1) + 0.02 * Math.sin(2.9 * t + 0.3);

export const createIllustrativeSignals = (channel: SignalChannel): SignalPair => {
  const { fn, range } = generators[channel];
  const times = Array.from({ length: SAMPLES }, (_, i) => (i / (SAMPLES - 1)) * DURATION);
  const human = times.map(fn);
  const model = times.map((t) => {
    const value = fn(Math.max(0, t - MODEL_LAG)) * 0.96 + deviation(t);
    return channel === "steering" ? value : clamp01(value);
  });
  return { human, model, range };
};
