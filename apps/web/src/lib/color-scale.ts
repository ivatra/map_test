export interface IColorScale {
  property: string;
  steps: number;
  startColor: string;
  endColor: string;
}

export interface IScaleBucket {
  from: number;
  to: number;
  color: string;
}

type TRgb = [number, number, number];

export function buildPalette(
  start: string,
  end: string,
  steps: number,
): string[] {
  if (steps <= 1) return [start];

  const from = hexToRgb(start);
  const to = hexToRgb(end);
  const palette: string[] = [];

  for (let i = 0; i < steps; i++) {
    palette.push(rgbToHex(mix(from, to, i / (steps - 1))));
  }

  return palette;
}

export function bucketIndex(
  value: number,
  min: number,
  max: number,
  steps: number,
): number {
  if (max <= min) return 0;

  const index = Math.floor(((value - min) / (max - min)) * steps);

  return Math.min(Math.max(index, 0), steps - 1);
}

export function buildBuckets(
  scale: IColorScale,
  min: number,
  max: number,
): IScaleBucket[] {
  const palette = buildPalette(scale.startColor, scale.endColor, scale.steps);
  const span = (max - min) / scale.steps;

  return palette.map((color, index) => ({
    from: min + span * index,
    to: index === scale.steps - 1 ? max : min + span * (index + 1),
    color,
  }));
}

function hexToRgb(hex: string): TRgb {
  const value = hex.replace("#", "");

  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function mix(from: TRgb, to: TRgb, t: number): TRgb {
  return [
    Math.round(from[0] + (to[0] - from[0]) * t),
    Math.round(from[1] + (to[1] - from[1]) * t),
    Math.round(from[2] + (to[2] - from[2]) * t),
  ];
}

function rgbToHex([r, g, b]: TRgb): string {
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}

function channel(value: number): string {
  return value.toString(16).padStart(2, "0");
}
