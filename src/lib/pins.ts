/**
 * The places the hero sets at a point on the screen rather than on the map:
 * Toronto and New York (two of the falcon's routes) and five capitals, each but
 * Washington with a line from where the falcon lands. `x` and `y` are
 * fractions of the hero's width and height: the middle of the place's dot and
 * name. The browser puts each one
 * there, or as near as it is clear of the words, the header and the other
 * names (src/scripts/home/pins.ts); the server draws them for a 2:1 hero
 * (src/lib/atlas.ts). No dependencies: the browser bundle imports this file.
 */
export type Pt = [number, number];

export type PinKey = 'toronto' | 'newYork' | 'washington' | 'brasilia' | 'moscow' | 'beijing' | 'khartoum';

export interface Pin {
  key: PinKey;
  /** One of the falcon's routes (else a capital, with a line from the hub). */
  route?: boolean;
  /** The company's other city: a dot as strong as a route's, and no line. */
  base?: boolean;
  x: number;
  y: number;
}

export const PINS: readonly Pin[] = [
  { key: 'toronto', route: true, x: 0.082, y: 0.073 },
  { key: 'newYork', route: true, x: 0.105, y: 0.23 },
  { key: 'washington', base: true, x: 0.03, y: 0.311 },
  { key: 'brasilia', x: 0.1, y: 0.808 },
  { key: 'moscow', x: 0.766, y: 0.085 },
  { key: 'beijing', x: 0.968, y: 0.233 },
  { key: 'khartoum', x: 0.622, y: 0.558 },
];

/** How far a line bows, as a share of its length: a gentle arc first, then
 *  wider ones, one way and the other, until it clears the words. */
export const BOWS = [0.12, -0.12, 0.2, -0.2, 0.3, -0.3, 0.42, -0.42, 0.56, -0.56, 0.72];

export type Side = 'left' | 'right' | 'above' | 'below';

/** The dot sits on the side of its name that its line arrives from, so the
 *  line never crosses the name. */
export function dotSide(from: Pt, at: Pt): Side {
  const dx = from[0] - at[0];
  const dy = from[1] - at[1];
  if (Math.abs(dx) > Math.abs(dy) * 0.75) return dx > 0 ? 'right' : 'left';
  return dy < 0 ? 'above' : 'below';
}

/** A line's normal on its northern side: lines bow poleward, as great
 *  circles do. */
function north(a: Pt, b: Pt): Pt {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  return n[1] > 0 || (n[1] === 0 && n[0] > 0) ? [-n[0], -n[1]] : n;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A line's control points: from the hub to a capital's dot (a quadratic),
 *  or a route's last stretch, on from where it leaves the falcon (j,
 *  heading g) to the city's dot without a corner (a cubic). */
export function curve(a: Pt, b: Pt, bow: number, g?: Pt): Pt[] {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = north(a, b);
  if (!g) return [a, [(a[0] + b[0]) / 2 + n[0] * bow * l, (a[1] + b[1]) / 2 + n[1] * bow * l], b];
  return [
    a,
    [a[0] + g[0] * l * 0.35, a[1] + g[1] * l * 0.35],
    [a[0] + (b[0] - a[0]) * 0.7 + n[0] * bow * l, a[1] + (b[1] - a[1]) * 0.7 + n[1] * bow * l],
    b,
  ];
}

/** A point along a curve's control points, t from 0 to 1. */
export function pointAt(c: Pt[], t: number): Pt {
  let pts = c;
  while (pts.length > 1) pts = pts.slice(1).map((p, i) => [pts[i]![0] + (p[0] - pts[i]![0]) * t, pts[i]![1] + (p[1] - pts[i]![1]) * t] as Pt);
  return pts[0]!;
}

/** The SVG path of a curve (for a route, the part after its head). */
export function pathOf(c: Pt[], head = ''): string {
  const p = c.slice(1).map((q) => `${r1(q[0])} ${r1(q[1])}`);
  return head ? `${head}C${p.join(' ')}` : `M${r1(c[0]![0])} ${r1(c[0]![1])}Q${p.join(' ')}`;
}

export const spokePath = (a: Pt, b: Pt, bow: number) => pathOf(curve(a, b, bow));
export const tailPath = (j: Pt, g: Pt, b: Pt, bow: number) => pathOf(curve(j, b, bow, g), ' ').trim();

/** Where a dot and its name go so that together they are centred on c.
 *  tw, th: the name's width and height; asc: its baseline below its top. */
export function arrange(c: Pt, side: Side, tw: number, th: number, asc: number, gap: number) {
  let dot: Pt;
  let text: Pt;
  let anchor: 'start' | 'middle' | 'end';
  if (side === 'left' || side === 'right') {
    const half = (tw + gap) / 2;
    const top = c[1] - th / 2;
    dot = [side === 'right' ? c[0] + half : c[0] - half, c[1]];
    text = [side === 'right' ? dot[0] - gap : dot[0] + gap, top + asc];
    anchor = side === 'right' ? 'end' : 'start';
  } else {
    const half = (th + gap) / 2;
    dot = [c[0], side === 'above' ? c[1] - half : c[1] + half];
    const top = side === 'above' ? dot[1] + gap : dot[1] - gap - th;
    text = [c[0], top + asc];
    anchor = 'middle';
  }
  const left = anchor === 'start' ? text[0] : anchor === 'end' ? text[0] - tw : text[0] - tw / 2;
  const top = text[1] - asc;
  const box = {
    left: Math.min(left, dot[0] - 3),
    top: Math.min(top, dot[1] - 3),
    right: Math.max(left + tw, dot[0] + 3),
    bottom: Math.max(top + th, dot[1] + 3),
  };
  return { dot, text, anchor, box };
}
