import Lenis from 'lenis';

/**
 * Inertial smooth scrolling (Lenis). Respects prefers-reduced-motion.
 * The instance lives on window.__lenis so menus / scroll locks can pause it.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined' || window.__lenis) return window.__lenis;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  window.__lenis = lenis;
  return lenis;
}

/** Scroll to a section id (with optional offset for a fixed nav). */
export function scrollToId(id, offset = 0) {
  const el = typeof id === 'string' ? document.getElementById(id.replace('#', '')) : id;
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -offset, duration: 1.6 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
