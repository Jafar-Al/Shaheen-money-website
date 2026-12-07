/**
 * PoweredBy.astro, in the browser. Bundled with the rest of the homepage's
 * behaviour (src/scripts/home/index.ts).
 *
 * The strip is only ever still, all three logos there, unless this script
 * says otherwise: it sets `data-pb` (ready, in, out) on a strip it is about
 * to play, and CSS does the moving. Same rule as the Land engine
 * (src/lib/motion/reveal.ts): nothing is hidden that is not being watched,
 * and a strip already on screen is never hidden.
 *
 *   full     loops: land in turn, hold, leave in turn, a beat, again
 *   lite     lands once when it first comes into view, then stays
 *   reduced  does nothing: the strip stays as it is drawn
 *
 * It runs only while the strip is on screen and the tab is visible. Going
 * off screen or into the background stops the clock and leaves the row where
 * it is (shown, if it was shown); coming back picks it up from there.
 */
import { afterFirstPaint, motionLevel, onMotionChange } from '../../lib/motion/level';

// How long the CSS takes (PoweredBy.astro: --motion-scene plus the stagger of
// the last logo, and the hairline's delay), rounded up a little.
const LAND = 1600;
const LEAVE = 1400;
const HOLD = 4000;
const REST = 700;

const strip = document.querySelector<HTMLElement>('[data-partners]');

if (strip && 'IntersectionObserver' in window && motionLevel() !== 'reduced') {
  const lite = motionLevel() === 'lite';
  let timer = 0;
  let onScreen = false;
  let running = false;
  let finished = false;

  const set = (state: string) => {
    strip.dataset.pb = state;
  };
  const later = (fn: () => void, ms: number) => {
    timer = window.setTimeout(fn, ms);
  };

  // ready -> in: the reset has to be drawn before the landing starts.
  const land = () => {
    set('ready');
    void strip.offsetWidth;
    set('in');
    if (lite) {
      finished = true;
      return;
    }
    later(leave, LAND + HOLD);
  };
  const leave = () => {
    set('out');
    later(land, LEAVE + REST);
  };

  const start = () => {
    running = true;
    const state = strip.dataset.pb;
    if (state === 'ready' || state === 'out') land();
    else if (state === 'in') later(leave, HOLD);
    else {
      // Already on screen when the page loaded: it is there, so it holds first.
      set('in');
      if (lite) finished = true;
      else later(leave, HOLD);
    }
  };
  const stop = () => {
    running = false;
    window.clearTimeout(timer);
  };
  const sync = () => {
    if (finished) return;
    const should = onScreen && !document.hidden;
    if (should && !running) start();
    else if (!should && running) stop();
  };

  const measure = () => {
    const r = strip.getBoundingClientRect();
    onScreen = r.bottom > 0 && r.top < window.innerHeight;
  };

  afterFirstPaint(() => {
    measure();
    if (!onScreen) set('ready');
    new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.5 },
    ).observe(strip);
    document.addEventListener('visibilitychange', sync);
    // A page restored from the back/forward cache comes back with its timers gone.
    window.addEventListener('pageshow', (event) => {
      if (!event.persisted) return;
      stop();
      measure();
      sync();
    });
    // The visitor can turn reduced motion on while the page is open: stop, show.
    onMotionChange(() => {
      if (motionLevel() !== 'reduced') return;
      stop();
      finished = true;
      delete strip.dataset.pb;
    });
    sync();
  });
}

export {};
