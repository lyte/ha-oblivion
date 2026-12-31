export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

export function arcPath(cx: number, cy: number, r: number, d1: number, d2: number): string {
  const [x1, y1] = polar(cx, cy, r, d1);
  const [x2, y2] = polar(cx, cy, r, d2);
  const large = d2 - d1 > 180 ? 1 : 0;
  return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

export function iso(ox: number, oy: number, x: number, y: number, z = 0): [number, number] {
  return [ox + (x - y) * 1.05, oy + (x + y) * 0.5 - z];
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function formatTemp(n: number | null, digits = 1): string {
  if (n === null) return "—";
  const sign = n < 0 ? "−" : "";
  return `${sign}${Math.abs(n).toFixed(digits)}`;
}

export function formatKw(n: number | null, digits = 2): string {
  if (n === null) return "—";
  return `${n.toFixed(digits)} kW`;
}
