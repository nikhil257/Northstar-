// Home hero background: the blue graph paper is there from the start, then the diagrams on it draw themselves.
import gsap from 'gsap';

const DRAW_FROM = 0.4; // the graph paper is alone for this long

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
  if (!art) return;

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

  // Every start state is set by now, so the diagrams can be shown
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
