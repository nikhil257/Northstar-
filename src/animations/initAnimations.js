import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
 * Scroll animations, driven by the `fd-animate` attribute:
 *
 *   heading-anime             split text: each word is a mask, its letters slide up into it one by one
 *   fade-in-bottom (fade-up, fade-in-up, fade-in-left, fade-in-right)
 *                             the element fades in from below (or from the side)
 *   child-fade-in-bottom (child-fade-up, ...)
 *                             each direct child fades in on its own; a child with its own
 *                             fd-animate (e.g. a heading) keeps its own animation
 *
 * Hierarchy: everything that scrolls into view together plays as one sequence in page order
 * (tag -> heading -> text -> button -> cards), so a section reads top to bottom, left to right.
 * The hidden start states live in global.css under `html.fd-anim`, which Layout.astro only sets
 * when the visitor has not asked for reduced motion.
 */

const FADES = ['fade-up', 'fade-in-up', 'fade-in-bottom', 'fade-in-left', 'fade-in-right'];

const SEQUENCE_GAP = 0.1; // seconds between items that enter together
const HEADING_GAP = 0.25; // a heading holds the next item back a little longer
const MAX_DELAY = 1.2; // long grids: later items catch up instead of waiting

const isFade = (name) => FADES.includes(name);
const isChildFade = (name) => name?.startsWith('child-') && isFade(name.slice(6));

// Split a heading into word masks and letters, keeping its inner elements (links, spans, <br>).
const splitHeading = (heading) => {
  const label = heading.textContent.replace(/\s+/g, ' ').trim();
  if (!label) return [];

  const preservesNewlines = getComputedStyle(heading).whiteSpace.startsWith('pre');
  const characters = [];

  heading.setAttribute('aria-label', label);
  // Links/buttons inside the heading keep their own accessible name.
  heading.querySelectorAll('a, button').forEach((el) => {
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  });

  const splitText = (textNode) => {
    const fragment = document.createDocumentFragment();

    textNode.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;

      if (/^\s+$/.test(part)) {
        const newlines = preservesNewlines ? (part.match(/\n/g)?.length ?? 0) : 0;
        if (newlines) for (let i = 0; i < newlines; i += 1) fragment.append(document.createElement('br'));
        else fragment.append(' ');
        return;
      }

      // The word is the mask. Top-aligned so it sits exactly where the plain text did; the
      // padding/negative margin pair gives descenders and italic overhangs room inside the mask.
      const word = document.createElement('span');
      word.setAttribute('aria-hidden', 'true');
      word.dataset.fdWord = '';

      // CSS `capitalize` would see every letter box as a new word and capitalise all of them,
      // so capitalise here (first letter, and after a hyphen or slash, as browsers do) and turn
      // the transform off inside the word.
      let text = part;
      if (getComputedStyle(textNode.parentElement).textTransform === 'capitalize') {
        text = part.replace(/(^|[-–—/(“"])(\p{Ll})/gu, (match, before, letter) => before + letter.toUpperCase());
        word.style.textTransform = 'none';
      }

      Array.from(text).forEach((letter) => {
        const char = document.createElement('span');
        char.dataset.fdChar = '';
        char.textContent = letter;
        word.append(char);
        characters.push(char);
      });

      fragment.append(word);
    });

    textNode.replaceWith(fragment);
  };

  const walk = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) splitText(child);
      else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') walk(child);
    });
  };

  walk(heading);
  return characters;
};

const byPageOrder = (a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

export const initAnimations = (container) => {
  const root = document.documentElement;
  if (!root.classList.contains('fd-anim')) return () => {};
  window.__fdAnimReady = true;

  const headings = new Map(); // heading element -> { html, characters }
  const units = [];

  const context = gsap.context(() => {
    container.querySelectorAll('[fd-animate]').forEach((el) => {
      const name = el.getAttribute('fd-animate');

      if (name === 'heading-anime') {
        const html = el.innerHTML;
        const characters = splitHeading(el);
        if (characters.length) {
          headings.set(el, { html, characters });
          units.push(el);
        }
      } else if (isFade(name)) {
        units.push(el);
      } else if (isChildFade(name)) {
        Array.from(el.children).forEach((child) => {
          if (!child.hasAttribute('fd-animate')) {
            child.dataset.fdChild = name.slice(6);
            units.push(child);
          }
        });
      }
    });

    const revealed = new Set();

    const reveal = (batch) => {
      let delay = 0;

      batch
        .filter((el) => !revealed.has(el))
        .sort(byPageOrder)
        .forEach((el) => {
          revealed.add(el);
          const heading = headings.get(el);

          if (heading) {
            gsap.to(heading.characters, { y: 0, autoAlpha: 1, duration: 1, ease: 'power4.out', stagger: 0.02, delay });
            delay = Math.min(delay + HEADING_GAP, MAX_DELAY);
          } else {
            gsap.to(el, { x: 0, y: 0, autoAlpha: 1, duration: 1.1, ease: 'power4.out', delay });
            delay = Math.min(delay + SEQUENCE_GAP, MAX_DELAY);
          }
        });
    };

    // On load, everything already on screen plays as the first sequence (even below the 90% line).
    reveal(
      units.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0;
      }),
    );

    ScrollTrigger.batch(units, {
      start: 'top 90%',
      once: true,
      interval: 0.1,
      onEnter: reveal,
    });

    // Items near the very bottom of the page can never scroll up to 90%: play whatever is
    // still hidden once the visitor reaches the end of the page.
    ScrollTrigger.create({
      trigger: document.body,
      start: 'bottom-=4 bottom', // a few px early: the very last scroll pixel doesn't always count as "entered"
      once: true,
      onEnter: () => reveal(units.slice()),
    });
  }, container);

  // Recalculate trigger positions when the page height changes (images loading, filters, accordions).
  // Only when the height really changed: a refresh can itself nudge the layout, and refreshing on
  // every observer callback would loop.
  let refreshTimer = 0;
  let lastHeight = document.body.scrollHeight;
  const resizeObserver = new ResizeObserver(() => {
    const height = document.body.scrollHeight;
    if (Math.abs(height - lastHeight) < 2) return;
    lastHeight = height;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
  });
  resizeObserver.observe(document.body);

  ScrollTrigger.refresh();

  return () => {
    resizeObserver.disconnect();
    clearTimeout(refreshTimer);
    context.revert();
    headings.forEach(({ html }, el) => {
      el.innerHTML = html;
      el.removeAttribute('aria-label');
    });
    units.forEach((el) => delete el.dataset.fdChild);
  };
};
