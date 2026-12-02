import { initAnimations } from '../animations/initAnimations.js';

let cleanup;

function run() {
  cleanup?.();
  cleanup = initAnimations(document.body);
}

if (document.readyState !== 'loading') {
  run();
} else {
  document.addEventListener('DOMContentLoaded', run);
}

// Re-run automatically if Astro View Transitions are ever enabled.
document.addEventListener('astro:page-load', run);
