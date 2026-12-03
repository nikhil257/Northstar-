import Lenis from 'lenis';

function setup() {
  const lenis = new Lenis({
    lerp: 0.08,
    smoothTouch: false,
    normalizeWheel: true,
    wheelMultiplier: 1,
    infinite: false,
  });

  let rafId;
  function raf(time) {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  }

  rafId = requestAnimationFrame(raf);

  const startLenis = () => {
    document.body.classList.remove('scroll-locked');
    lenis.start();
  };

  if (document.readyState === 'complete') {
    startLenis();
  } else {
    window.addEventListener('load', startLenis);
  }

  window.lenis = lenis; // e.g. lenis.scrollTo(element, { offset: -140 }) for in-page links
  window.lenisCustomStart = startLenis;

  window.lenisCustomStop = function () {
    document.body.classList.add('scroll-locked');
    lenis.stop();
  };

  window.__lenisTeardown = () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('load', startLenis);
    lenis.destroy();
  };
}

setup();
