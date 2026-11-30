/**
 * The tasteskill kit the landing page is built on. Its files are copied, unchanged, into
 * `public/assets` and served from this origin, so the content policy needs no new source.
 *
 * The kit styles the whole document (it keys on attributes of <html>), so it is only loaded on the
 * landing page, and every link that leaves the page is a full page load: nothing of it reaches the
 * sign-in form or the dashboard.
 */

/** Dealt by the kit (start.mjs, deal.mjs): software, hero centred, buttons pill, ground sand. */
export const KIT_HTML_ATTRS: Readonly<Record<string, string>> = {
  'data-type': 'software',
  'data-radius': 'soft',
  'data-buttons': 'pill',
  'data-ground': 'sand',
  'data-motion': '',
};

/** In the order the kit asks for (starter.html). */
export const KIT_STYLESHEETS: readonly string[] = [
  '/assets/system.css',
  '/assets/ui/cards.css',
  '/assets/motion/motion.css',
  '/assets/backgrounds/backgrounds.css',
  '/assets/layout/layout.css',
  '/assets/icons/icon.css',
  '/assets/ui/base.css',
  '/assets/ui/toggles/fragment.css',
  '/assets/ui/voice/fragment.css',
  '/assets/diagrams/diagram.css',
];

/** Module scripts, loaded with the request's nonce. system.js loads ui.js and the moment itself. */
export const KIT_SCRIPTS: readonly string[] = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

/**
 * Runs before the landing page paints: puts the kit's attributes on <html> and starts the hero's
 * entrance (the two timers are the kit's own fallbacks if its scripts are late). A constant with no
 * input in it. React escapes script text, so it avoids & < > and quotes: strings use backticks.
 */
export const KIT_HEAD_SCRIPT = [
  '(function(){var d=document.documentElement;',
  ...Object.entries(KIT_HTML_ATTRS).map(([name, value]) => `d.setAttribute(\`${name}\`,\`${value}\`);`),
  'd.classList.add(`m-enter`,`mo-js`);',
  'setTimeout(function(){d.classList.add(`m-enter-done`)},700);',
  'setTimeout(function(){d.classList.add(`mo-safe`)},2500);',
  '})();',
].join('');

/**
 * The dealt palette and type (start.mjs css: palette mint-pink-accounts, type instrument), plus the
 * few rules the page needs because it lives inside the app's shell (Tailwind's body colours and
 * smooth scrolling come from globals.css). `display` and `mono` are the self-hosted font stacks.
 */
export function kitTokens(display: string, mono: string): string {
  return `
:root {
  --p-bg: #f8f8f8; --p-surface: #eeeeee; --p-ink: #0a0a0a; --p-muted: #6a6a6a;
  --p-accent: #1f6b3a; --p-accent-ink: #ffffff; --p-action: #1f6b3a; --p-action-ink: #ffffff;
  --p-inv-bg: #0a0a0a; --p-inv-surface: #171717; --p-inv-ink: #f8f8f8; --p-inv-muted: #939393;
  --p-inv-accent: #1f6b3a; --p-inv-accent-ink: #ffffff; --p-inv-action: #1f6b3a; --p-inv-action-ink: #ffffff;
  --font-display: ${display};
  --font-text: ${display};
  --font-mono: ${mono};
  --display-weight: 500;
  --display-tracking: -0.028em;
  --display-tracking-xl: -0.036em;
  --display-stretch: 96%;
  --ly-scale: 1.04;
}
html[data-type] { scroll-behavior: auto; }
html[data-type] body { background: var(--bg); color: var(--ink); font: 400 var(--t-body)/1.55 var(--font-text); }
html[data-type] :is(h1, h2, h3) { font-family: var(--font-display); }
`;
}

/** Page CSS the recipes allow: the feature panels' height and the brand mark's colours. */
export const PAGE_CSS = `
#features .panel { --p-h: 336px; }
@media (max-width: 639px) { #features .panel { --p-h: 240px; } }
#setup .panel { --p-h: 560px; background: var(--surface); }
@media (min-width: 640px) and (max-width: 1023px) { #setup .panel { --p-h: 480px; } }
@media (max-width: 639px) { #setup .panel { --p-h: 340px; } }
/* Tailwind also has start-7 / start-9 (inset-inline-start: 1.75rem); on the kit's grid they are columns only */
html[data-type] .grid > :is(.start-7, .start-9) { inset-inline-start: auto; }
/* the app shell wraps every page in a fading div; here it steps aside so the page is header, main, footer */
html[data-type] .page-enter { display: contents; }
/* the lead is text people read: ink, not grey (system.md, Type) */
.hero--centred .hero__lead { color: var(--ink); }
/* the display face's tall caps need a little more line than the kit's .86 */
#contact .close__word { line-height: 1.02; }
@media (max-width: 639px) { #contact .close__word { font-size: clamp(48px, 17vw, 96px); } }
/* a phone: the bar is the logo and the menu; Sign in and the main action move into the sheet */
@media (max-width: 639px) {
  .nav:not(.is-open) .nav__actions { display: none; }
  html[data-type] header.nav:not(.is-open) .nav__bar > .nav__toggle { margin-left: auto; margin-right: 0; }
}
/* 640 to 1279: the three cards stack or go two-up, so the features take two screens there */
@media (min-width: 640px) and (max-width: 1279px) { #features { --h: 2; } }
.nav__logo .brand-mark, .closing .brand-mark { flex: none; }
/* html[data-type] outranks the app logo's own dark-mode classes, so the mark follows the kit's ground */
html[data-type] .brand-mark rect { fill: var(--ink); }
html[data-type] .brand-mark path { stroke: var(--bg); }
html[data-type] .brand-mark circle { fill: var(--accent); }
.setup-steps { margin: 0; padding: 0; list-style: decimal inside; font-size: var(--t-body); line-height: 1.6; }
@media (min-width: 640px) and (max-width: 1023px) { #features .panel { --p-h: 420px; } }
/* a phone: the pill keeps only its first fact, so it stays under half the column (layout-v4.md, Equal edges) */
@media (max-width: 639px) { .hero--centred .pill .muted { display: none; } }
.setup-steps strong { font-weight: 500; }
`;
