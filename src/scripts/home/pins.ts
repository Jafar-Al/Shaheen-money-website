/**
 * The hero's places set on the screen (src/lib/pins.ts), fitted to it: each
 * dot and name centred where the design puts it, or at the nearest spot
 * clear of the words, the header, the falcon and the map's other names; then
 * its line drawn to the dot, bowed only as far as it must be to stay off the
 * words. Runs again when the hero changes size.
 */
import { BOWS, arrange, curve, dotSide, pathOf, pointAt, type Pt } from '../../lib/pins';

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const FRAME_W = 1600;
const hits = (a: Box, b: Box, pad: number) =>
  a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
const inside = (p: Pt, b: Box, pad: number) =>
  p[0] > b.left - pad && p[0] < b.right + pad && p[1] > b.top - pad && p[1] < b.bottom + pad;

// Nearest first: the spot itself, then rings of spots further out.
const SPOTS: Pt[] = [[0, 0]];
for (let r = 8; r <= 480; r += 8) {
  const n = Math.max(12, Math.round(r / 4));
  for (let i = 0; i < n; i++) SPOTS.push([Math.cos((i / n) * 2 * Math.PI) * r, Math.sin((i / n) * 2 * Math.PI) * r]);
}

export function initPins(hero: HTMLElement): void {
  const layer = hero.querySelector<HTMLElement>('[data-pins]');
  const svg = layer?.querySelector<SVGSVGElement>('svg');
  const stage = hero.querySelector<HTMLElement>('.stage-wide');
  if (!layer || !svg || !stage) return;
  const wrap = layer.parentElement!;

  const layout = () => {
    // A phone upright shows the tall frame, without these places.
    if (!stage.offsetWidth || !wrap.offsetWidth) return;
    const cw = wrap.clientWidth;
    const ch = wrap.clientHeight;
    const k = stage.offsetWidth / FRAME_W;
    const ox = stage.offsetLeft;
    const oy = stage.offsetTop;
    svg.setAttribute('viewBox', `${-ox / k} ${-oy / k} ${cw / k} ${ch / k}`);
    const toFrame = (p: Pt): Pt => [(p[0] - ox) / k, (p[1] - oy) / k];
    const toHero = (p: Pt): Pt => [p[0] * k + ox, p[1] * k + oy];

    const origin = hero.getBoundingClientRect();
    const box = (el: Element): Box | undefined => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return undefined;
      return { left: r.left - origin.left, top: r.top - origin.top, right: r.right - origin.left, bottom: r.bottom - origin.top };
    };
    // Where an element sits before its entrance moves it (the words rise into
    // place, the slip lands): offsets ignore transforms.
    const page = (el: HTMLElement): Pt => {
      let x = 0;
      let y = 0;
      for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
        x += e.offsetLeft;
        y += e.offsetTop;
      }
      return [x, y];
    };
    const at = page(hero);
    const still = (el: Element): Box | undefined => {
      if (!(el instanceof HTMLElement) || !el.offsetWidth) return undefined;
      const [x, y] = page(el);
      return { left: x - at[0], top: y - at[1], right: x - at[0] + el.offsetWidth, bottom: y - at[1] + el.offsetHeight };
    };
    const boxes = (sel: string, root: ParentNode = hero, measure = box) =>
      [...root.querySelectorAll(sel)].map(measure).filter((b): b is Box => Boolean(b));
    // What a line must not cross: the words, as one block (nothing is set
    // in the gaps between their lines), and the Powered by slip.
    const copy = boxes('#hero-title .hero-line-inner, .hero-point, .hero-actions > *, .hero-evidence', hero, still);
    const words = [
      ...(copy.length
        ? [
            {
              left: Math.min(...copy.map((b) => b.left)),
              top: Math.min(...copy.map((b) => b.top)),
              right: Math.max(...copy.map((b) => b.right)),
              bottom: Math.max(...copy.map((b) => b.bottom)),
            },
          ]
        : []),
      ...boxes('.pb-slip', document, still),
    ];
    // What a name must not cover: those, the header, the falcon and the
    // map's other names.
    const falcon = hero.querySelector('.hero-falcon');
    const fb = falcon && still(falcon);
    const header = boxes('[data-site-header] :is(.header-home, .nav-link, .header-lang, .header-cta, .menu-toggle)', document);
    const taken = [
      ...words,
      ...header,
      ...boxes('.atlas-lines.atlas-wide :is(.capital-name, .city-name, .exit-name)'),
      ...(fb ? [{ left: fb.left + (fb.right - fb.left) * 0.1, top: fb.top, right: fb.right, bottom: fb.bottom }] : []),
    ];
    const bounds: Box = { left: 8, top: 8, right: cw - 8, bottom: ch - 8 };

    const names: Box[] = [];
    for (const g of layer.querySelectorAll<SVGGElement>('g[data-pin]')) {
      const key = g.dataset.pin!;
      const text = g.querySelector('text')!;
      const dot = g.querySelector('circle')!;
      const lines = [...layer.querySelectorAll<SVGPathElement>(`path[data-pin="${key}"]`)];
      const from = (g.dataset.from ?? '').split(' ').map(Number) as Pt;
      const heading = g.dataset.g ? (g.dataset.g.split(' ').map(Number) as Pt) : undefined;
      const start = toHero(from);
      const target: Pt = [Number(g.dataset.x) * cw, Number(g.dataset.y) * ch];
      const side = dotSide(start, target);

      // The name's size, in pixels (hidden by a media query: no name).
      const bb = text.getBBox();
      const tw = bb.width * k;
      const th = bb.height * k;
      const asc = (Number(text.getAttribute('y')) - bb.y) * k;
      const gap = 7 * k;
      const free = (b: Box) =>
        b.left >= bounds.left &&
        b.right <= bounds.right &&
        b.top >= bounds.top &&
        b.bottom <= bounds.bottom &&
        !header.some((t) => hits(b, t, 12)) &&
        ![...taken, ...names].some((t) => hits(b, t, 8));

      // How often a line to this spot, bowed so far, crosses the words, the
      // header, a name, or leaves the hero.
      const avoid = [...words, ...header, ...names];
      const crossings = (end: Pt, own: Box, bow: number) => {
        const c = curve(start, end, bow, heading);
        const steps = Math.max(24, Math.ceil(Math.hypot(end[0] - start[0], end[1] - start[1]) / 6));
        let n = 0;
        for (let i = 1; i < steps; i++) {
          const p = pointAt(c, i / steps);
          if (Math.hypot(p[0] - end[0], p[1] - end[1]) < 8) continue;
          if (!inside(p, bounds, 0) || inside(p, own, 2) || avoid.some((b) => inside(p, b, 6))) n++;
        }
        return n;
      };
      const clearBow = (a: ReturnType<typeof arrange>) => BOWS.find((bow) => !crossings(a.dot, a.box, bow));

      // The nearest spot clear of everything whose line is clear with a gentle
      // bow; else the nearest whose line is clear at all; else the nearest.
      let best: ReturnType<typeof arrange> | undefined;
      let bow: number | undefined;
      let clearLine: { a: ReturnType<typeof arrange>; bow: number } | undefined;
      let first: ReturnType<typeof arrange> | undefined;
      let tried = 0;
      if (tw) {
        for (const [dx, dy] of SPOTS) {
          const a = arrange([target[0] + dx, target[1] + dy], side, tw, th, asc, gap);
          if (!free(a.box)) continue;
          first ??= a;
          if (!lines.length) {
            best = a;
            break;
          }
          if (++tried > 160) break;
          const b = clearBow(a);
          if (b !== undefined && Math.abs(b) <= 0.3) {
            best = a;
            bow = b;
            break;
          }
          if (b !== undefined) clearLine ??= { a, bow: b };
        }
      }
      if (!best && clearLine) ({ a: best, bow } = clearLine);
      best ??= first ?? arrange(target, side, tw, th, asc, gap);
      if (tw) names.push(best.box);
      const pick = best;
      bow ??= BOWS.reduce((x, y) => (crossings(pick.dot, pick.box, y) < crossings(pick.dot, pick.box, x) ? y : x));

      const d = toFrame(best.dot);
      const t = toFrame(best.text);
      dot.setAttribute('cx', d[0].toFixed(1));
      dot.setAttribute('cy', d[1].toFixed(1));
      text.setAttribute('x', t[0].toFixed(1));
      text.setAttribute('y', t[1].toFixed(1));
      text.setAttribute('text-anchor', best.anchor);
      // A route's line starts where it leaves the falcon (its stretch over
      // the falcon is drawn under it, with the map); a capital's at Amman.
      const path = pathOf(curve(from, d, bow, heading), heading && `M${from[0].toFixed(1)} ${from[1].toFixed(1)}`);
      for (const line of lines) {
        line.setAttribute('d', path);
        if (line.classList.contains('packet')) line.setAttribute('stroke-dasharray', `${((14 / line.getTotalLength()) * 1000).toFixed(2)} 1000`);
      }
    }

    // The layer closes in on Amman with the map as the hero scrolls away.
    const amman = hero.querySelector('.atlas-wide .amman-dot');
    const ab = amman && box(amman);
    if (ab) layer.parentElement!.style.transformOrigin = `${(ab.left + ab.right) / 2}px ${(ab.top + ab.bottom) / 2}px`;
    layer.toggleAttribute('data-laid', true);
  };

  layout();
  // Again once the words have risen into place and the fonts are in.
  setTimeout(layout, 1300);
  let frame = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layout);
  }).observe(hero);
  void document.fonts?.ready.then(layout);
}
