import Lenis from "lenis";

let lenis = null;

// Smooth scrolling for the whole page.
export function initScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  let frame = requestAnimationFrame(function raf(time) {
    lenis.raf(time);
    frame = requestAnimationFrame(raf);
  });
  return () => {
    cancelAnimationFrame(frame);
    lenis.destroy();
    lenis = null;
  };
}

// Scroll to a section by id (or to the top when id is "top").
export function scrollToId(id) {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (target === null) return;
  const offset = id === "top" ? 0 : -(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 76) + 1;
  if (lenis) lenis.scrollTo(target, { offset });
  else if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
  else target.scrollIntoView({ behavior: "smooth" });
}

export function pauseScroll(paused) {
  if (!lenis) return;
  if (paused) lenis.stop();
  else lenis.start();
}
