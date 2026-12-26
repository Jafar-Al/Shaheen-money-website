/**
 * Header behaviour: the header takes the temperature of the section under
 * it ([data-temp="night" | "paper"]; the innermost match wins), and turns
 * solid, with a hairline, once the page has moved. One rAF per frame at
 * most, reading a handful of rects.
 */
import { afterFirstPaint } from '../lib/motion/level';

const header = document.querySelector<HTMLElement>('[data-site-header]');

if (header) {
  const zones = [...document.querySelectorAll<HTMLElement>('main [data-temp], footer[data-temp]')];
  const fallback = header.dataset.top === 'night' ? 'night' : 'paper';
  let frame = 0;

  const update = () => {
    frame = 0;
    const line = header.getBoundingClientRect().bottom - 1;
    let temp = fallback;
    for (const zone of zones) {
      const r = zone.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) temp = zone.dataset.temp === 'night' ? 'night' : 'paper';
    }
    header.classList.toggle('t-night', temp === 'night');
    header.classList.toggle('t-paper', temp === 'paper');
    header.toggleAttribute('data-scrolled', window.scrollY > 8);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  // The first state is rendered on the server (BaseLayout's temp); measure
  // only once the first frame is up, for a page that opens scrolled.
  afterFirstPaint(update);
}
