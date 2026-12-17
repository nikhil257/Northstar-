// Home hero background: 1. only the blue, 2. the diagrams draw themselves, 3. the graph lines sweep in.
import gsap from 'gsap';

const DRAW_FROM = 0.4; // the blue is alone for this long
const GRID_FROM = 2.6; // the graph paper starts as the diagrams finish

/**
 * The export keeps many lines in one <path>, dashes included (each dash is its own piece).
 * One <path> per piece lets solid lines draw and dashes appear one after another.
 */
function splitPath(path) {
  const pieces = path.getAttribute('d').split(/(?=M)/).filter(Boolean);
  if (pieces.length < 2) return [path];
  const parts = pieces.map((d) => {
    const part = path.cloneNode(false);
    part.removeAttribute('id');
    part.setAttribute('d', d);
    return part;
  });
  path.replaceWith(...parts);
  return parts;
}

function play(root) {
  const art = root.querySelector('[data-hero-art]');
  const grid = root.querySelector('[data-hero-grid]');
  if (!art || !grid) return;

  const tl = gsap.timeline();
  const strokes = [...art.querySelectorAll('path[stroke]')];
  const labels = [...art.querySelectorAll('path:not([stroke])')];

  strokes.forEach((path, i) => {
    const start = DRAW_FROM + (i / strokes.length) * 0.9;
    const parts = splitPath(path);
    parts.forEach((part, k) => {
      const length = part.getTotalLength();
      const at = start + (k / parts.length) * 0.8;
      if (length > 30) {
        tl.fromTo(
          part,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' },
          at,
        );
      } else {
        tl.from(part, { opacity: 0, duration: 0.25, ease: 'none' }, at);
      }
    });
  });
  tl.from(labels, { opacity: 0, duration: 0.5, ease: 'power1.out', stagger: { amount: 0.8 } }, DRAW_FROM + 0.9);

  // Graph lines: vertical ones run down, horizontal ones run across (the end point moves, so dashes stay dashes)
  ['x', 'y'].forEach((axis) => {
    const lines = [...grid.querySelectorAll(`[data-hero-line="${axis}"]`)];
    const end = axis === 'x' ? 'x2' : 'y2';
    // read the full lengths before the start state (0) overwrites them
    const full = lines.map((line) => +line.getAttribute(end));
    tl.fromTo(
      lines,
      { attr: { [end]: 0 }, opacity: 0 },
      { attr: { [end]: (i) => full[i] }, opacity: 1, duration: 1.2, ease: 'power2.inOut', stagger: { amount: 0.6 } },
      GRID_FROM,
    );
  });

  // Every start state is set by now, so the layers can be shown
  root.setAttribute('data-hero-ready', '');
}

function init() {
  const root = document.querySelector('[data-hero-bg]');
  if (!root || root.hasAttribute('data-hero-ready')) return;
  if (!document.documentElement.classList.contains('fd-anim')) return;
  play(root);
}

if (document.readyState !== 'loading') init();
else document.addEventListener('DOMContentLoaded', init);
document.addEventListener('astro:page-load', init);
