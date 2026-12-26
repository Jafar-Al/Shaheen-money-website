/**
 * LocaleSwitch.astro, in the browser. The menu is a native <details>; this
 * closes it on Escape (focus returns to the pill), on a click elsewhere,
 * when focus leaves it, and when the page comes back from the back/forward
 * cache.
 */
const menus = [...document.querySelectorAll<HTMLDetailsElement>('[data-lang-menu]')];

for (const menu of menus) {
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  });
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}

if (menus.length) {
  document.addEventListener('pointerdown', (event) => {
    for (const menu of menus) if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
  });
  window.addEventListener('pageshow', () => {
    for (const menu of menus) menu.open = false;
  });
}

export {};
