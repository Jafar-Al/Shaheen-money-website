/**
 * The Feather Line glyph set: 24×24 grid, 1.5 stroke, butt caps and mitred
 * joins, and a nib-cut tail on every arrow shaft (the angled terminal of a
 * feather's quill). Deliberately small: numerals, coordinates and words do
 * the work icons did before. No shields, globes, coins or checkmarks.
 *
 * Inner SVG markup only; rendered by Icon.astro, which strokes with
 * currentColor. A shape that must be filled says so itself.
 */
const shaftH = '<path fill="currentColor" stroke="none" d="M4 11.25h14.25v1.5H5.5z"/>';
const shaftV = '<path fill="currentColor" stroke="none" d="M11.25 4v14.25h1.5V5.5z"/>';

export const icons = {
  'arrow-right': `${shaftH}<path d="M13.25 6.75 18.5 12l-5.25 5.25"/>`,
  'arrow-down': `${shaftV}<path d="M6.75 13.25 12 18.5l5.25-5.25"/>`,
  'arrow-up-right': '<path fill="currentColor" stroke="none" d="M6.47 16.47 16.2 6.74l1.06 1.06-9.73 9.73-1.25.19z"/><path d="M9.25 6.75h8v8"/>',
  'chevron-down': '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
  plus: '<path d="M12 4.5v15M4.5 12h15"/>',
  minus: '<path d="M4.5 12h15"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M3.5 9h17M3.5 15h17"/>',
  download: `<path fill="currentColor" stroke="none" d="M11.25 3.5v11.25h1.5V5z"/><path d="M7.25 10.5 12 15.25l4.75-4.75M4.5 19.75h15"/>`,
  play: '<path fill="currentColor" stroke="none" d="M8 5.25v13.5L19 12z"/>',
  pause: '<path fill="currentColor" stroke="none" d="M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z"/>',
  mail: '<path d="M3.5 5.75h17v12.5h-17z"/><path d="m3.75 6.25 8.25 6.5 8.25-6.5"/>',
  phone: '<path d="M7.25 2.75h9.5v18.5h-9.5z"/><path d="M10.75 18h2.5"/>',
  pin: '<path d="M12 21.25S5.75 15.6 5.75 10.25a6.25 6.25 0 0 1 12.5 0C18.25 15.6 12 21.25 12 21.25z"/><path d="M12 12.25a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>',
  file: '<path d="M5.75 2.75h8.5l4 4v14.5H5.75z"/><path d="M14 2.75v4.25h4.25M8.75 12h6.5M8.75 15.5h6.5"/>',
  // The operations console's search field and sign-out (src/components/admin).
  search: '<path d="M10.5 16.75a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5z"/><path d="m15 15 5.25 5.25"/>',
  'sign-out': '<path d="M10.75 4.75H4.75v14.5h6"/><path fill="currentColor" stroke="none" d="M8.5 11.25h10.75v1.5H10z"/><path d="M15.25 7.5 19.75 12l-4.5 4.5"/>',
  link: '<path d="M9.5 14.5 14.5 9.5"/><path d="M11 17.25H7.75a3.75 3.75 0 0 1 0-7.5H11M13 6.75h3.25a3.75 3.75 0 0 1 0 7.5H13"/>',
  check: '<path d="M5.5 12.25 9.75 16.5 18.5 7.75"/>',
} as const;

export type IconName = keyof typeof icons;
