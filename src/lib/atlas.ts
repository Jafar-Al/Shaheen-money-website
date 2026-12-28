/**
 * Build-time geometry for the hero atlas (only the resulting path data and
 * label positions reach the browser).
 *
 * The idea: the falcon lands on Abu Dhabi, one of the two cities the
 * company works from, and every one of its feathers is a route. The mark's
 * five feather strokes all run from upper left to lower right, and every
 * origin city in the corridor data that sends from the west (Toronto, New
 * York, London, Paris, Berlin) lies on that side of it. So each feather is
 * drawn out, from its tip, toward the city it flew in from.
 *
 * Projection: Equal Earth, whose parallels are straight, so the engraved
 * hatching of the land runs along lines of latitude. Natural Earth 1:110m
 * land (public domain, via world-atlas); no country borders. Coordinates are
 * city centres from src/data/network-map.ts; nothing is hard-coded here.
 *
 * Around it, the Arab capitals: each is a place on the map with its name in
 * the page's language, and a line runs from where the beak lands to every
 * one that is far enough away to need it. Names that would collide are set
 * apart by hand (see `capitals` in each frame), because a cluster of
 * capitals within a few millimetres cannot be placed by a rule.
 *
 * Two frames, because a phone is not a small desktop: `wide` (1600×1000)
 * for tablets and up, `tall` (400×860) for phones, each with its own
 * framing and its own falcon box. The tall one names no place: its lines,
 * running in and out on every side, are the whole picture. The falcon is HTML (FalconFlight.astro,
 * untouched) laid over the SVG; its box is given here in round percentages
 * of the frame, and the hero's CSS uses the same numbers. The component
 * asserts they agree, so the feather tips and the routes cannot drift apart.
 */
import { geoEqualEarth, geoInterpolate, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import land110 from 'world-atlas/land-110m.json';
import falconSvg from '../assets/brand/falcon.svg?raw';
import { capitals, cities, heroCorridors, type CapitalKey, type CityKey } from '../data/network-map';
import type { Locale } from '../i18n/config';
import { PINS, arrange, dotSide, spokePath, tailPath, type PinKey } from './pins';

type Pt = [number, number];
export type FrameId = 'wide' | 'tall';

/** Where a capital's name goes, in frame units from its dot. */
interface CapitalPlace {
  dx: number;
  dy: number;
  anchor: 'start' | 'middle' | 'end';
  /** A hairline from the dot to the name, for names set apart from it. */
  leader?: boolean;
  /** A line from the hub to this capital. */
  spoke?: boolean;
  /** The dot is already drawn (the hub's). */
  noDot?: boolean;
  /** The dot only: where a name would collide with its neighbours. */
  noName?: boolean;
  /** Beyond the Arab world: drawn a step quieter, so the map stays calm. */
  far?: boolean;
  /** How far its arc bows, as a share of its length (a frame with `arcs`). */
  bow?: number;
  /** Left out in these languages (where the headline sits over it). */
  skip?: readonly Locale[];
}

interface FrameSpec {
  w: number;
  h: number;
  /** The falcon's box, in percent of the frame (the hero CSS uses these). */
  falcon: { x: number; y: number; w: number };
  /** Projection: central meridian and scale. */
  centreLon: number;
  scale: number;
  /** Which of the hero corridors this frame draws. */
  corridors: readonly CityKey[];
  /** Cities that get a name (the rest are dots). */
  named: readonly CityKey[];
  /** The capitals this frame draws, and where each name sits. */
  capitals: Partial<Record<CapitalKey, CapitalPlace>>;
  /** Draws the places of src/lib/pins.ts (set on the screen, not the map). */
  pins?: boolean;
  /** Every line is one arc, bowed the same way, not a great circle: on a
   *  small map a great circle is all but straight, and a route's turn out of
   *  its feather reads as a kink. */
  arcs?: boolean;
}

/** A place with its line and its dot, and no name. */
const POINT = { dx: 0, dy: 0, anchor: 'middle', spoke: true, noName: true } as const satisfies CapitalPlace;

export const FRAMES: Record<FrameId, FrameSpec> = {
  wide: {
    w: 1600,
    h: 1000,
    falcon: { x: 65.6, y: 33.2, w: 11 },
    centreLon: 24,
    scale: 720,
    corridors: heroCorridors,
    named: ['london', 'paris', 'berlin'],
    // Offsets are from each dot. The Levant's four are within 30 units of
    // each other, so their names stand apart, clear of the falcon's wing
    // on one side and of the Atlantic's lines under them.
    capitals: {
      amman: { dx: 12, dy: 12, anchor: 'start', spoke: true },
      damascus: { dx: 2, dy: -21, anchor: 'middle', spoke: true },
      beirut: { dx: -10, dy: 0, anchor: 'end', spoke: true },
      jerusalem: { dx: -9, dy: -9, anchor: 'end', spoke: true },
      cairo: { dx: -9, dy: 15, anchor: 'end', spoke: true },
      riyadh: { dx: 0, dy: 20, anchor: 'middle', spoke: true },
      doha: { dx: 0, dy: 20, anchor: 'middle', spoke: true },
      abuDhabi: { dx: 14, dy: 16, anchor: 'start', noDot: true },
      dubai: { dx: 10, dy: -4, anchor: 'start' },
      // Further out, a step quieter. North Africa's three sit along one fan
      // across the Mediterranean: Algiers and Tunis named above their dots,
      // clear of the lines running under them.
      rabat: { dx: 0, dy: -10, anchor: 'middle', spoke: true, far: true },
      algiers: { dx: 0, dy: -10, anchor: 'middle', spoke: true, far: true },
      tunis: { dx: 0, dy: -10, anchor: 'middle', spoke: true, far: true },
      // The middle of Africa, under the North African three, named to the
      // right of their dots, away from the headline.
      abuja: { dx: 9, dy: 4, anchor: 'start', spoke: true, far: true },
      ndjamena: { dx: 9, dy: 4, anchor: 'start', spoke: true, far: true },
      madrid: { dx: 0, dy: -10, anchor: 'middle', spoke: true, far: true },
      rome: { dx: 8, dy: 4, anchor: 'start', spoke: true, far: true },
      // Named to the left: a 4:3 screen ends just past the dot.
      newDelhi: { dx: -8, dy: 18, anchor: 'end', spoke: true, far: true },
      islamabad: { dx: -8, dy: -8, anchor: 'end', spoke: true, far: true },
    },
    // Toronto, New York, Washington, Brasília, Moscow, Beijing and Khartoum.
    pins: true,
  },
  tall: {
    w: 400,
    h: 860,
    falcon: { x: 47.4, y: 20.4, w: 32 },
    centreLon: 30,
    scale: 380,
    corridors: heroCorridors,
    named: [],
    // A phone names no place: the picture is the falcon with a line in from
    // or out to every side. The ones near it end on the screen, at a dot;
    // the others run on past its edges.
    capitals: {
      // Each bow keeps its line clear of the feathers' tips and of the next
      // line, so no two of them cross.
      cairo: { ...POINT, bow: -0.03 },
      riyadh: POINT,
      doha: POINT,
      abuDhabi: { ...POINT, spoke: false, noDot: true },
      dubai: { ...POINT, spoke: false },
      moscow: { ...POINT, far: true, bow: 0.25 },
      newDelhi: { ...POINT, far: true, bow: 0.08 },
      tunis: { ...POINT, far: true, bow: 0.05 },
      khartoum: { ...POINT, far: true },
      beijing: { ...POINT, far: true, bow: 0.22 },
      rabat: { ...POINT, far: true, bow: 0.09 },
      ndjamena: { ...POINT, far: true },
    },
    arcs: true,
  },
};

/** Where the falcon lands, and every line starts: the company's city in the
 *  Gulf (the other is Washington; see `Places.astro`). */
const HUB = capitals.abuDhabi;

/** The point of the wide frame, across, that the hero keeps at 66% of its
 *  width (Hero.astro's CSS uses the same number): the map stays where it is
 *  whatever the screen, and the words keep the open half. */
export const MAP_ANCHOR = 0.628125;

/** The falcon mark's beak tip, in its own 240-unit box: it lands on the hub. */
const BEAK: Pt = [205, 226];
/** The mark's third stroke is the head and beak (FalconFlight.astro lists
 *  the strokes in the same order): it reaches the hub and carries no route. */
const BEAK_STROKE = 2;

const r1 = (n: number) => Math.round(n * 10) / 10;

export function coords(lon: number, lat: number): string {
  return `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}  ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
}

/** The mark's strokes: each one's trailing tip (upper left) and its direction there. */
function strokes() {
  const d = falconSvg.match(/ d="([^"]+)"/)?.[1] ?? '';
  const axis: Pt = [-0.66, -0.75];
  return d
    .split(/(?=M)/)
    .filter(Boolean)
    .map((sub) => {
      const nums = sub.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
      const pts: Pt[] = [];
      for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i]!, nums[i + 1]!]);
      const score = (p: Pt) => p[0] * axis[0] + p[1] * axis[1];
      const tip = pts.reduce((a, b) => (score(b) > score(a) ? b : a));
      const base = pts.reduce((a, b) => (score(b) < score(a) ? b : a));
      const len = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
      return { tip, dir: [(tip[0] - base[0]) / len, (tip[1] - base[1]) / len] as Pt };
    });
}

/** A route's first stretch: out of the feather's tip T along its direction,
 *  into the heading g at J. */
function headControls(T: Pt, dir: Pt, J: Pt, g: Pt): [Pt, Pt] {
  const span = Math.hypot(J[0] - T[0], J[1] - T[1]);
  return [
    [T[0] + dir[0] * span * 0.5, T[1] + dir[1] * span * 0.5],
    [J[0] - g[0] * span * 0.35, J[1] - g[1] * span * 0.35],
  ];
}
function headPath(T: Pt, dir: Pt, J: Pt, g: Pt): string {
  const [c1, c2] = headControls(T, dir, J, g);
  return `M${r1(T[0])} ${r1(T[1])}C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(J[0])} ${r1(J[1])}`;
}

/** A route as one arc: out of the feather's tip T along its direction, over
 *  to P without a second turn. */
function arcFrom(T: Pt, dir: Pt, P: Pt): string {
  const l = Math.hypot(P[0] - T[0], P[1] - T[1]);
  const c: Pt = [T[0] + dir[0] * l * ARC_REACH, T[1] + dir[1] * l * ARC_REACH];
  return `M${r1(T[0])} ${r1(T[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(P[0])} ${r1(P[1])}`;
}
const ARC_REACH = 0.4;
const ARC_BOW = 0.12;

export interface HeroRoute {
  key: CityKey;
  name: string;
  d: string;
  /** Length in frame units, for the packet's dash. */
  length: number;
  /** Where an off-frame route leaves the frame: the edge label goes here. */
  exit?: { x: number; y: number; anchor: 'start' | 'end' } | undefined;
  /** Ends at a place set on the screen (src/lib/pins.ts): drawn with it,
   *  except `head`, its stretch over the falcon, which stays under it. */
  pinned: boolean;
  head?: string | undefined;
}

export interface HeroCity {
  key: CityKey;
  x: number;
  y: number;
  name?: string | undefined;
  coords: string;
  label: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
  route: boolean;
}

export interface HeroSpoke {
  key: CapitalKey;
  d: string;
  far: boolean;
  /** Length in frame units, for a packet's dash. */
  length: number;
}

export interface HeroPlace {
  key: CapitalKey;
  /** The dot (absent for the hub, whose dot and ring are drawn separately). */
  dot?: { x: number; y: number } | undefined;
  name?: string | undefined;
  tx: number;
  ty: number;
  anchor: 'start' | 'middle' | 'end';
  leader?: string | undefined;
  far: boolean;
}

/** A place of src/lib/pins.ts, drawn for a 2:1 hero (frame units). */
export interface HeroPin {
  key: PinKey;
  name: string;
  route: boolean;
  base: boolean;
  /** Where its line starts: the hub, or where its route leaves the falcon
   *  (heading g; the stretch from the feather's tip is the route's `head`,
   *  drawn under the falcon with the map). */
  from: [number, number];
  g?: [number, number] | undefined;
  /** Where the design puts it, in fractions of the hero. */
  x: number;
  y: number;
  dot: [number, number];
  text: [number, number];
  anchor: 'start' | 'middle' | 'end';
  /** Its line (for a route, from where it leaves the falcon). */
  d: string;
}

export interface HeroFrame {
  id: FrameId;
  w: number;
  h: number;
  land: string;
  routes: HeroRoute[];
  cities: HeroCity[];
  /** The capitals: the hub's own point, the lines out of it and the places
   *  they reach. */
  hub: { x: number; y: number; spokes: HeroSpoke[]; places: HeroPlace[] };
  /** The places set on the screen rather than on the map. */
  pins: HeroPin[];
  falcon: FrameSpec['falcon'];
  /** The falcon at rest, in frame units: what a line above it is cut by. */
  mark: { d: string; transform: string };
}

const cache = new Map<string, HeroFrame>();

export function heroFrame(id: FrameId, locale: Locale): HeroFrame {
  const hit = cache.get(`${id}:${locale}`);
  if (hit) return hit;
  const spec = FRAMES[id];
  const { w: W, h: H } = spec;

  // Falcon box in frame units; the hub is where its beak lands.
  const fb = { x: (spec.falcon.x / 100) * W, y: (spec.falcon.y / 100) * H, w: (spec.falcon.w / 100) * W };
  const A: Pt = [fb.x + (BEAK[0] / 240) * fb.w, fb.y + (BEAK[1] / 240) * fb.w];
  const fromFalcon = ([fx, fy]: Pt): Pt => [fb.x + (fx / 240) * fb.w, fb.y + (fy / 240) * fb.w];

  const projection = geoEqualEarth().rotate([-spec.centreLon, 0]).scale(spec.scale).translate([0, 0]).precision(0.6);
  const [ax, ay] = projection([HUB.lon, HUB.lat])!;
  projection.translate([A[0] - ax, A[1] - ay]);
  // Keep land past the frame only where a screen can see it. The wide stage
  // slides sideways and wider screens see more of the world beside it, but
  // it always spans the hero's height; the tall stage always covers its
  // hero. The scroll-out zoom only closes in. A 6% margin covers the pointer
  // parallax. (Clipping the rest keeps the inline map, which comes before
  // nothing but is still bytes, about half the size.)
  const side = id === 'wide' ? 0.6 : 0.06;
  projection.clipExtent([
    [-W * side, -H * 0.06],
    [W * (1 + side), H * 1.06],
  ]);
  const path = geoPath(projection).digits(1);
  const project = (lon: number, lat: number) => projection([lon, lat]) as Pt;

  // Feathers ordered across the fan (by where their tip sits across the
  // mark's axis), corridors by the angle at which each city is seen from the
  // hub: paired in that order, no two routes cross.
  const feathers = strokes()
    .filter((_, i) => i !== BEAK_STROKE)
    .map((s) => ({ ...s, across: s.tip[0] * 0.75 - s.tip[1] * 0.66 }))
    .sort((a, b) => a.across - b.across);
  // A place of src/lib/pins.ts, for a 2:1 hero: the hero's stage is 1.05
  // of its height tall, starts 2.5% above it and puts MAP_ANCHOR at 66%
  // across (Hero.astro), so a hero height is W / 1.68 frame units.
  const U = W / 1.68;
  const pinAt = (x: number, y: number): Pt => [MAP_ANCHOR * W + (x - 0.66) * 2 * U, (y + 0.025) * U];
  const pinFor = (key: string) => (spec.pins ? PINS.find((p) => p.key === key) : undefined);
  const pinned = new Map<string, { head: string; j: Pt; g: Pt; d: string }>();

  const target = (key: CityKey): Pt => {
    const pin = pinFor(key);
    return pin ? pinAt(pin.x, pin.y) : project(cities[key].lon, cities[key].lat);
  };
  const angle = (key: CityKey) => {
    const [x, y] = target(key);
    return Math.atan2(A[1] - y, A[0] - x);
  };
  const byAngle = [...heroCorridors].sort((a, b) => angle(a) - angle(b));

  const routes: HeroRoute[] = byAngle
    .map((key, i) => ({ key, feather: feathers[i]! }))
    .filter(({ key }) => spec.corridors.includes(key))
    .map(({ key, feather }) => {
      const T = fromFalcon(feather.tip);
      const c = cities[key];
      const m = fb.w * 0.04;
      const offFalcon = ([x, y]: Pt) => x < fb.x - m || x > fb.x + fb.w + m || y < fb.y - m || y > fb.y + fb.w + m;

      // A pinned route heads straight for its place on the screen. It goes
      // on in the layer above the falcon from J, so J is outside its box.
      const pin = pinFor(key);
      if (pin) {
        const P = pinAt(pin.x, pin.y);
        const length = Math.hypot(P[0] - T[0], P[1] - T[1]);
        const g: Pt = [(P[0] - T[0]) / length, (P[1] - T[1]) / length];
        let span = fb.w * 0.3;
        const at = (s: number): Pt => [T[0] + g[0] * s, T[1] + g[1] * s];
        while (!offFalcon(at(span))) span += 2;
        const J = at(span);
        const head = headPath(T, feather.dir, J, g);
        const d = head + tailPath(J, g, P, 0.12);
        pinned.set(key, { head, j: J, g, d });
        return { key, name: c.name[locale], d, length: Math.round(length), exit: undefined, pinned: true, head };
      }

      if (spec.arcs) {
        const P = project(c.lon, c.lat);
        const length = Math.hypot(P[0] - T[0], P[1] - T[1]);
        return { key, name: c.name[locale], d: arcFrom(T, feather.dir, P), length: Math.round(length), exit: undefined, pinned: false };
      }

      const interpolate = geoInterpolate([HUB.lon, HUB.lat], [c.lon, c.lat]);
      const samples: Pt[] = Array.from({ length: 97 }, (_, k) => {
        const [lon, lat] = interpolate(k / 96);
        return project(lon, lat);
      });
      // Join the great circle clear of the falcon, with room for the
      // feather to turn into the route.
      const reach = Math.hypot(T[0] - A[0], T[1] - A[1]);
      let j = samples.findIndex((p) => Math.hypot(p[0] - A[0], p[1] - A[1]) > reach + fb.w * 0.3);
      if (j < 1) j = Math.min(6, samples.length - 2);
      const J = samples[j]!;
      const next = samples[j + 1]!;
      const gl = Math.hypot(next[0] - J[0], next[1] - J[1]) || 1;
      const g: Pt = [(next[0] - J[0]) / gl, (next[1] - J[1]) / gl];
      const [c1, c2] = headControls(T, feather.dir, J, g);
      const rest = samples.slice(j + 1);

      let length = 0;
      let prev = T;
      for (let k = 1; k <= 16; k++) {
        const t = k / 16;
        const m = 1 - t;
        const p: Pt = [
          m ** 3 * T[0] + 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0] + t ** 3 * J[0],
          m ** 3 * T[1] + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t ** 3 * J[1],
        ];
        length += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
        prev = p;
      }
      for (const p of rest) {
        length += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
        prev = p;
      }

      const head = headPath(T, feather.dir, J, g);
      const end = samples[samples.length - 1]!;
      const inside = (p: Pt) => p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H;
      let exit: HeroRoute['exit'];
      if (!inside(end)) {
        const margin = W * 0.02;
        const out = samples.find((p) => p[0] < margin || p[1] < margin || p[0] > W - margin);
        if (out) {
          const x = Math.min(Math.max(out[0], margin), W - margin);
          exit = { x: r1(x), y: r1(Math.max(out[1], margin)), anchor: x < W / 2 ? 'start' : 'end' };
        }
      }

      return {
        key,
        name: c.name[locale],
        d: head + rest.map((p) => `L${r1(p[0])} ${r1(p[1])}`).join(''),
        length: Math.round(length),
        exit,
        pinned: false,
      };
    });

  // The corridor cities inside the frame and clear of the falcon: the map
  // names only the places its routes reach (calmer than every network city).
  const pad = fb.w * 0.04;
  const underFalcon = ([x, y]: Pt) => x > fb.x - pad && x < fb.x + fb.w + pad && y > fb.y - pad && y < fb.y + fb.w + pad;
  const margin = W * 0.03;
  const shown: HeroCity[] = (Object.keys(cities) as CityKey[])
    .filter((key) => spec.corridors.includes(key))
    .map((key) => ({ key, p: project(cities[key].lon, cities[key].lat) }))
    .filter(({ p }) => p[0] > margin && p[0] < W - margin && p[1] > margin && p[1] < H - margin && !underFalcon(p))
    .map(({ key, p }) => {
      const c = cities[key];
      return {
        key,
        x: r1(p[0]),
        y: r1(p[1]),
        name: spec.named.includes(key) ? c.name[locale] : undefined,
        coords: coords(c.lon, c.lat),
        label: c.label,
        route: spec.corridors.includes(key),
      };
    });

  // The capitals. Each line is the real great circle from the hub, so the
  // Levant's four run almost together, as the cities do.
  const hubSpokes: HeroSpoke[] = [];
  const hubPlaces: HeroPlace[] = [];
  for (const key of Object.keys(spec.capitals) as CapitalKey[]) {
    const place = spec.capitals[key]!;
    if (place.skip?.includes(locale)) continue;
    const c = capitals[key];
    const interpolate = geoInterpolate([HUB.lon, HUB.lat], [c.lon, c.lat]);
    const [px, py] = project(c.lon, c.lat);
    const anchor = place.anchor;
    const tx = r1(px + place.dx);
    const ty = r1(py + place.dy);
    hubPlaces.push({
      key,
      dot: place.noDot ? undefined : { x: r1(px), y: r1(py) },
      name: place.noName ? undefined : c.name[locale],
      tx,
      ty,
      anchor,
      leader: place.leader ? `M${r1(px)} ${r1(py)}L${r1(tx - (anchor === 'start' ? 4 : anchor === 'end' ? -4 : 0))} ${r1(ty - 4)}` : undefined,
      far: Boolean(place.far),
    });
    if (place.spoke) {
      // From the beak, not from the projected city centre: the falcon lands there.
      const samples = Array.from({ length: 25 }, (_, k) => project(...interpolate(k / 24)));
      hubSpokes.push({
        key,
        far: Boolean(place.far),
        d: spec.arcs ? spokePath(A, [px, py], place.bow ?? ARC_BOW) : `M${r1(A[0])} ${r1(A[1])}` + samples.slice(1).map((p) => `L${r1(p[0])} ${r1(p[1])}`).join(''),
        length: Math.round(Math.hypot(px - A[0], py - A[1])),
      });
    }
  }

  // The places set on the screen: each dot on the side its line comes from,
  // the name's width estimated (the browser measures it).
  const pins: HeroPin[] = [];
  if (spec.pins) {
    for (const pin of PINS) {
      const name = (pin.route ? cities[pin.key as CityKey] : capitals[pin.key as CapitalKey]).name[locale];
      const route = pinned.get(pin.key);
      const from: Pt = route ? route.j : A;
      const fs = locale === 'ar' ? 14 : 12.5;
      const tw = name.length * fs * (locale === 'ar' ? 0.5 : 0.68);
      const at = pinAt(pin.x, pin.y);
      const c: Pt = [Math.min(Math.max(at[0], tw / 2 + 24), W - tw / 2 - 24), at[1]];
      const { dot, text, anchor } = arrange(c, dotSide(from, c), tw, fs, fs * 0.75, 7);
      pins.push({
        key: pin.key,
        name,
        route: Boolean(pin.route),
        base: Boolean(pin.base),
        from: [r1(from[0]), r1(from[1])],
        g: route && [r1(route.g[0] * 1000) / 1000, r1(route.g[1] * 1000) / 1000],
        x: pin.x,
        y: pin.y,
        dot: [r1(dot[0]), r1(dot[1])],
        text: [r1(text[0]), r1(text[1])],
        anchor,
        d: route ? `M${r1(route.j[0])} ${r1(route.j[1])}${tailPath(route.j, route.g, dot, 0.12)}` : spokePath(A, dot, 0.12),
      });
    }
  }

  const landTopo = land110 as unknown as Topology<{ land: GeometryCollection }>;
  const frame: HeroFrame = {
    id,
    w: W,
    h: H,
    land: path(feature(landTopo, landTopo.objects.land)) ?? '',
    routes,
    cities: shown,
    hub: { x: r1(A[0]), y: r1(A[1]), spokes: hubSpokes, places: hubPlaces },
    pins,
    falcon: spec.falcon,
    mark: { d: falconSvg.match(/ d="([^"]+)"/)?.[1] ?? '', transform: `translate(${r1(fb.x)} ${r1(fb.y)}) scale(${fb.w / 240})` },
  };
  cache.set(`${id}:${locale}`, frame);
  return frame;
}
