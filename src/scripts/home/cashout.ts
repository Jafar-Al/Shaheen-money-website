/**
 * CashOut.astro, in the browser. Bundled with the rest of the homepage's
 * behaviour (src/scripts/home/index.ts) so the page makes one request for it.
 *
 * One job: the hairline that comes down from the top of the section and
 * lands, as a small solid dot, on the shop's sign. Where the sign sits
 * depends on how the chapter is laid out (three columns on a desktop, one
 * under the text on a phone), so the path is measured and drawn in pixels,
 * once the chapter has its real size and again whenever that changes. The
 * Draw itself (stroke-dashoffset) and the dot's arrival are CSS, driven by
 * the reveal engine; without this script the chapter is simply without the
 * hairline.
 */
import { afterFirstPaint } from '../../lib/motion/level';

const art = document.querySelector<HTMLElement>('[data-co-art]');
const section = art?.closest<HTMLElement>('section');
const wire = art?.querySelector<SVGSVGElement>('[data-co-wire]');
const path = wire?.querySelector<SVGPathElement>('path');
const dot = wire?.querySelector<SVGCircleElement>('circle');
const anchor = art?.querySelector<HTMLElement>('[data-art-anchor="sign"]');

if (art && section && wire && path && dot && anchor) {
  const wide = matchMedia('(min-width: 64rem)');
  let frame = 0;

  const layout = () => {
    frame = 0;
    const o = art.getBoundingClientRect();
    const s = section.getBoundingClientRect();
    const a = anchor.getBoundingClientRect();
    if (!o.width || !s.width) return;

    // Everything in the art's own pixels; the SVG sits on its top-left
    // corner and draws outside its box.
    const rtl = getComputedStyle(art).direction === 'rtl';
    const sign = rtl ? -1 : 1;
    const ax = a.left - o.left;
    const ay = a.top - o.top;
    const y0 = s.top - o.top - 16; // a little above the section: it is clipped there

    let d: string;
    if (wide.matches) {
      // From the top, leaning in from the inline-end side, to land square on the sign.
      const h = ay - y0;
      const sx = ax + sign * Math.min(72, h * 0.2);
      d = `M${sx} ${y0}Q${ax} ${y0 + h * 0.55} ${ax} ${ay}`;
    } else {
      // Down the inline-end margin, then a long, shallow sweep to the sign.
      const margin = parseFloat(getComputedStyle(section.querySelector('.page') ?? section).paddingInlineStart) || 20;
      const sx = rtl ? s.left - o.left + margin / 2 : s.right - o.left - margin / 2;
      const dx = Math.abs(sx - ax);
      const drop = Math.min(dx * 0.42, 140);
      const yb = ay - drop;
      d = `M${sx} ${y0}V${yb}C${sx} ${yb + drop * 0.8} ${ax + sign * dx * 0.3} ${ay - drop * 0.55} ${ax} ${ay}`;
    }
    path.setAttribute('d', d);
    dot.setAttribute('cx', String(ax));
    dot.setAttribute('cy', String(ay));
    wire.setAttribute('data-ready', '');
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(layout);
  };

  afterFirstPaint(() => {
    layout();
    // The chapter is laid out for real only once it comes near, its fonts are
    // in and the window has settled.
    const observer = new ResizeObserver(schedule);
    observer.observe(art);
    observer.observe(section);
    wide.addEventListener('change', schedule);
    section.addEventListener('contentvisibilityautostatechange', schedule);
    void document.fonts?.ready.then(schedule);
  });
}
