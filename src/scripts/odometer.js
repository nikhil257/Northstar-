import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Odometer number animation. Add the attribute to any element whose text is a number:
 *
 *   <p class="display-lg" data-odometer>80</p>
 *   <p class="text-stat" data-odometer data-odometer-duration="3">92%</p>
 *
 * Each digit rolls (alternately up and down) to its final value when the element scrolls into view.
 * Non-digits ("%", ",", ".", "×", "$", "+") stay static. The real text is kept for screen readers, and with
 * `prefers-reduced-motion` (or without JS) the final number is shown immediately.
 *
 * Adapted so the number keeps its designed size and position (the Figma numerals use tight tracking and
 * line-heights below 1):
 * - each digit cell is 1.1em tall, trimmed with a negative margin so the element's box and the glyph
 *   baseline stay exactly where they are without the animation
 * - each digit window is as wide as its final digit (tracking applied as a negative margin between
 *   windows), so the width does not change when the animation ends
 */

const CELL = 1.1; // digit cell height, in em
const escapeHtml = (ch) => ch.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function build(el, reduceMotion) {
  if (el.dataset.odometerReady) return;
  const value = el.textContent.trim();
  if (!/\d/.test(value)) return;

  const duration = parseFloat(el.dataset.odometerDuration) || 2.5;
  const style = getComputedStyle(el);
  const fontSize = parseFloat(style.fontSize);
  const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.2; // "normal"
  const tracking = parseFloat(style.letterSpacing) || 0;
  const cell = CELL * fontSize;
  const trim = (cell - lineHeight) / 2;

  // Advance width of a digit without tracking
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;letter-spacing:0';
  el.appendChild(probe);
  const widthOf = (ch) => {
    probe.textContent = ch;
    return probe.getBoundingClientRect().width;
  };

  let html = '';
  let i = 0;
  for (const ch of value) {
    // Non-digits stay static
    if (!/\d/.test(ch)) {
      html += `<span style="white-space:pre">${escapeHtml(ch)}</span>`;
      continue;
    }

    const up = i % 2 === 0;
    const nums = [];
    for (let s = 0; s < Math.min(i, 3); s++) nums.push(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
    for (let d = 0; d <= +ch; d++) nums.push(d);
    if (!up) nums.reverse();

    const last = -((nums.length - 1) / nums.length) * 100;
    const digits = nums
      .map((n) => `<span style="display:block;height:${cell}px;text-align:center;letter-spacing:0">${n}</span>`)
      .join('');

    html +=
      `<span style="display:block;flex:none;height:${cell}px;width:${widthOf(ch)}px;margin-right:${tracking}px;overflow:hidden">` +
      `<span data-from="${up ? 0 : last}" data-to="${up ? last : 0}" style="display:block">${digits}</span>` +
      `</span>`;
    i++;
  }
  probe.remove();

  el.innerHTML =
    `<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${escapeHtml(value)}</span>` +
    `<span aria-hidden="true" style="display:inline-flex;vertical-align:top;height:${cell}px;line-height:${cell}px;margin-block:${-trim}px">${html}</span>`;
  el.dataset.odometerReady = 'true';

  const tl = gsap.timeline({ paused: true });
  el.querySelectorAll('[data-from]').forEach((strip, idx) => {
    tl.fromTo(strip, { yPercent: +strip.dataset.from }, { yPercent: +strip.dataset.to, duration, ease: 'power3.out' }, idx * 0.1);
  });

  if (reduceMotion) {
    tl.progress(1);
    return;
  }

  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => tl.play(),
  });
}

function init() {
  const elements = document.querySelectorAll('[data-odometer]');
  if (!elements.length) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  elements.forEach((el) => build(el, reduceMotion));
  ScrollTrigger.refresh();
}

// Wait for the fonts so the digit widths are measured with the real typeface
function run() {
  (document.fonts?.ready ?? Promise.resolve()).then(init);
}

if (document.readyState !== 'loading') {
  run();
} else {
  document.addEventListener('DOMContentLoaded', run);
}

// Re-run automatically if Astro View Transitions are ever enabled.
document.addEventListener('astro:page-load', run);
