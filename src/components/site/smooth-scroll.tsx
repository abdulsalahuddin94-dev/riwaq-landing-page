import { useEffect } from "react";
import "lenis/dist/lenis.css";

/** Eased wheel scrolling for the whole page; off under reduced motion. Touch stays native. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let frame = 0;
    import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({ lerp: 0.09, anchors: true,
        prevent: (node) => !!node.closest?.("[role=dialog], .x-flips, .x-desk-mobile-nav") });
      const raf = (t: number) => { lenis.raf(t); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
      stop = () => { cancelAnimationFrame(frame); lenis.destroy(); };
    });
    return () => stop();
  }, []);
  return null;
}
