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
 * Desktop flow variant (>= 1024px): `data-odometer="flow"` elements inside one `data-odometer-group` wrapper
 * (the home About stats, "80" over "56") play together. The digit columns spin like slot-machine reels (left up, right down), the
 * left digits (8, 5) land first and the right digits (0, 6) land a beat later. Below 1024px these elements fall
 * back to the standard animation above.
 *
 * Adapted so the number keeps its designed size and position (the Figma numerals use tight tracking and
 * line-heights below 1):
 * - each digit cell is 1.1em tall, trimmed with a negative margin so the element's box and the glyph
 *   baseline stay exactly where they are without the animation
 * - each digit window is as wide as its final digit (tracking applied as a negative margin between
 *   windows), so the width does not change when the animation ends
 */

const CELL = 1.1; // digit cell height, in em
const flowQuery = matchMedia('(min-width: 1024px)');
let triggers = [];
const escapeHtml = (ch) => ch.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Standard animation: returns the digit strips to animate
function build(el) {
  if (el.dataset.odometerReady) return [];
  const value = (el.dataset.odometerValue ||= el.textContent.trim());
  if (!/\d/.test(value)) return [];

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

  return [...el.querySelectorAll('[data-from]')];
}

function reset(el) {
  if (!el.dataset.odometerReady) return;
  el.textContent = el.dataset.odometerValue;
  delete el.dataset.odometerReady;
}

/**
 * Desktop flow: the rows of one group ("80" over "56") are covered by one overlay, and each digit column is ONE
 * reel running through every row, so a digit travels across the gap between the rows instead of being cut at
 * each row's edge. The left column rolls up, the right one rolls down, the right one lands last. The real text
 * is hidden while it plays, then put back.
 * Returns a paused timeline, or null when the markup is not what the measurement expects.
 */
function buildFlow(wrapper, rows) {
  // Measure with offsets, not bounding rects: the rows are still translated by their fade-in animation
  if (getComputedStyle(wrapper).position === 'static') wrapper.style.position = 'relative';
  const offsetIn = (el) => {
    let x = 0;
    let y = 0;
    for (let n = el; n && n !== wrapper; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { x, y };
  };
  const wWidth = wrapper.offsetWidth;
  const data = [];
  for (const row of rows) {
    const value = row.dataset.odometerValue || row.textContent.trim();
    const node = row.firstChild;
    if (!/\d/.test(value) || !node || node.nodeType !== 3 || node.data !== value) return null;
    const rect = row.getBoundingClientRect();
    const at = offsetIn(row);
    const cs = getComputedStyle(row);
    const range = document.createRange();
    const chars = [...value].map((ch, i) => {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      return { ch, left: at.x + range.getBoundingClientRect().left - rect.left };
    });
    data.push({
      row,
      value,
      chars,
      digits: chars.filter((c) => /\d/.test(c.ch)),
      top: at.y,
      lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2,
      cs,
    });
  }

  const first = data[0];
  const last = data[data.length - 1];
  const pad = parseFloat(first.cs.fontSize) * 0.15;
  const pitch = data.length > 1 ? data[1].top - first.top : first.lh * 1.1;

  // Digits fade out toward the top and bottom edge of the reel (the fade sits inside the reel, so nothing spills over the heading
  // above). It closes once the reels have landed, so the final numbers are never dimmed. The overlay only exists from 1024px,
  // so tablet and mobile have no fade.
  const fadeH = parseFloat(first.cs.fontSize) * 0.3;
  const fade = 'linear-gradient(to bottom,transparent 0,#000 var(--f),#000 calc(100% - var(--f)),transparent 100%)';
  const overlay = document.createElement('span');
  overlay.dataset.odometerFlow = '';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.cssText =
    `--f:${fadeH}px;position:absolute;left:0;width:${wWidth}px;top:${first.top - pad}px;height:${last.top + last.lh - first.top + pad * 2}px;` +
    `overflow:hidden;pointer-events:none;display:block;visibility:visible;opacity:0;transform:none;white-space:pre;letter-spacing:0;` +
    `-webkit-mask-image:${fade};mask-image:${fade};` +
    `font-family:${first.cs.fontFamily};font-size:${first.cs.fontSize};font-weight:${first.cs.fontWeight};color:${first.cs.color};`;

  // The group's fade-in CSS hides its direct children (visibility, opacity, 60px offset); the inline styles above
  // override that for the overlay, which fades in on its own
  const tl = gsap.timeline({ paused: true });
  tl.to(overlay, { opacity: 1, duration: 0.8, ease: 'power1.out' }, 0);

  const cell = (text, left, top, lh) => {
    const c = document.createElement('span');
    c.textContent = text;
    c.style.cssText = `position:absolute;left:${left}px;top:${top}px;height:${lh}px;line-height:${lh}px;`;
    return c;
  };

  const cols = Math.max(...data.map((d) => d.digits.length));
  const strips = [];
  for (let d = 0; d < cols; d++) {
    const up = d % 2 === 0;
    const count = 8 + d * 4; // a few numbers pass by; the right column shows a few more than the left
    const strip = document.createElement('span');
    strip.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:0;will-change:transform';
    const anchor = data.find((r) => r.digits[d]);

    for (let k = 0; k < count; k++) {
      const top = (up ? k : data.length + k) * pitch + pad;
      strip.appendChild(cell(k % 10, anchor.digits[d].left, top, first.lh));
    }
    data.forEach((r, ri) => {
      const dig = r.digits[d];
      if (!dig) return;
      const top = (up ? count * pitch : 0) + (r.top - first.top) + pad;
      strip.appendChild(cell(dig.ch, dig.left, top, r.lh));
    });
    overlay.appendChild(strip);
    strips.push(strip);

    const from = up ? 0 : -count * pitch;
    const to = up ? -count * pitch : 0;
    tl.fromTo(strip, { y: from }, { y: to, duration: 1.8 + d * 0.3, ease: 'power3.inOut' }, d * 0.15);
  }

  tl.to(overlay, { '--f': '0px', duration: 0.5, ease: 'power1.out' }, '>');

  // Non-digit characters ("%", ",") stay put
  data.forEach((r) =>
    r.chars.forEach((c) => {
      if (!/\d/.test(c.ch)) overlay.appendChild(cell(c.ch, c.left, r.top - first.top + pad, r.lh));
    }),
  );

  // Hide the real text (keeps the layout) and show the overlay; swap back when the reels have landed
  data.forEach((r) => {
    r.row.dataset.odometerValue = r.value;
    r.row.dataset.odometerReady = 'true';
    r.row.innerHTML =
      `<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${escapeHtml(r.value)}</span>` +
      `<span aria-hidden="true" style="visibility:hidden">${escapeHtml(r.value)}</span>`;
  });
  wrapper.appendChild(overlay);
  tl.eventCallback('onComplete', () => {
    overlay.remove();
    data.forEach((r) => reset(r.row));
  });
  return tl;
}

function init() {
  const elements = [...document.querySelectorAll('[data-odometer]')];
  if (!elements.length) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = flowQuery.matches;

  triggers.forEach((t) => t.kill());
  triggers = [];
  document.querySelectorAll('[data-odometer-flow]').forEach((o) => o.remove());
  elements.forEach(reset);

  const markPlayed = (els) => els.forEach((e) => (e.dataset.odometerPlayed = '1'));
  const trigger = (el, start, tl, els) =>
    triggers.push(ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => (tl.play(), markPlayed(els)) }));

  // Desktop: rows of a [data-odometer-group] share one set of reels
  const flowGroups = new Map();
  if (desktop) {
    elements
      .filter((e) => e.dataset.odometer === 'flow')
      .forEach((e) => {
        const w = e.closest('[data-odometer-group]');
        if (w) flowGroups.set(w, [...(flowGroups.get(w) ?? []), e]);
      });
  }
  const handled = new Set();
  flowGroups.forEach((rows, wrapper) => {
    if (reduceMotion || rows.some((r) => r.dataset.odometerPlayed)) {
      rows.forEach((r) => handled.add(r));
      return;
    }
    const tl = buildFlow(wrapper, rows);
    if (!tl) return; // falls back to the standard animation below
    rows.forEach((r) => handled.add(r));
    trigger(wrapper, 'top 70%', tl, rows);
  });

  // Standard animation (mobile, tablet, other numbers)
  elements.forEach((el) => {
    if (handled.has(el)) return;
    const strips = build(el);
    if (!strips.length) return;
    const duration = parseFloat(el.dataset.odometerDuration) || 2.5;
    const tl = gsap.timeline({ paused: true });
    strips.forEach((strip, idx) => {
      tl.fromTo(strip, { yPercent: +strip.dataset.from }, { yPercent: +strip.dataset.to, duration, ease: 'power3.out' }, idx * 0.1);
    });
    if (reduceMotion || el.dataset.odometerPlayed) {
      tl.progress(1);
      return;
    }
    trigger(el, 'top 85%', tl, [el]);
  });
  // The stylesheet keeps the desktop flow numbers at opacity 0 until this point (no flash of the final number)
  elements.forEach((e) => e.dataset.odometer === 'flow' && (e.style.opacity = '1'));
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

// Switch between the standard and the desktop flow animation when the viewport crosses 1024px
flowQuery.addEventListener('change', () => {
  if (document.querySelector('[data-odometer="flow"]')) run();
});
