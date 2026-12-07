/**
 * CashPickupFlow.astro, in the browser. Bundled with the rest of the
 * homepage's behaviour (src/scripts/home/index.ts).
 *
 * The panel renders finished (stage 5, Ready) without this script. Here it
 * is wound back to stage 1 and, once revealed and on screen, stepped through
 * the five stages about every 1.6 s; Ready holds for about 3 s. Every visual
 * is CSS keyed on `data-stage`, so this only moves a number and the rail.
 *
 *   full     loops, but only while the panel is on screen and the tab is
 *            visible
 *   lite     plays once and stays on Ready
 *   reduced  does nothing: the finished state stays
 */
import { motionLevel, onMotionChange } from '../../lib/motion/level';
import { onReveal } from '../../lib/motion/reveal';

const panel = document.querySelector<HTMLElement>('[data-pickup]');
const steps = panel ? [...panel.querySelectorAll<HTMLElement>('[data-pickup-step]')] : [];

if (panel && steps.length > 1 && motionLevel() !== 'reduced') {
  const last = steps.length;
  const STEP = 1600;
  const HOLD = 3200;
  let stage = 1;
  let timer = 0;
  let revealed = false;
  let visible = !('IntersectionObserver' in window);

  const show = (n: number) => {
    stage = n;
    panel.dataset.stage = String(n);
    steps.forEach((step, i) => {
      const state = i + 1 < n ? 'done' : i + 1 === n ? 'current' : 'todo';
      step.dataset.state = state;
      if (state === 'current') step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
  };

  const run = () => {
    clearTimeout(timer);
    if (!revealed || !visible || document.hidden) return;
    panel.dataset.live = '';
    timer = window.setTimeout(next, stage === last ? HOLD : STEP);
  };

  const next = () => {
    if (stage < last) {
      delete panel.dataset.reset;
      show(stage + 1);
    } else if (motionLevel() === 'full') {
      panel.dataset.reset = '';
      show(1);
    } else return;
    run();
  };

  show(1);
  onReveal(panel, () => {
    revealed = true;
    run();
  });
  if (!visible) {
    new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        run();
      },
      { threshold: 0.3 },
    ).observe(panel);
  }
  document.addEventListener('visibilitychange', run);
  window.addEventListener('beforeprint', () => show(last));
  onMotionChange(() => {
    if (motionLevel() !== 'reduced') return;
    clearTimeout(timer);
    delete panel.dataset.live;
    delete panel.dataset.reset;
    show(last);
  });
}

export {};
