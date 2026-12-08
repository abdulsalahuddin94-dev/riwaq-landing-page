import { useEffect, useRef, useState, type RefObject } from "react";

/** True when the visitor asked the OS for less motion. Every scroll effect checks it. */
export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}

/**
 * Scroll progress of an element through the viewport, 0 → 1, written to a CSS variable on the
 * element (`--p` by default) every animation frame. No React re-render per frame.
 * start: progress 0 when the element's top reaches this fraction of the viewport (1 = bottom edge).
 * end:   progress 1 when the element's bottom reaches this fraction of the viewport.
 * Under reduced motion the variable stays at `rest` (default 1, the finished state).
 */
export function useScrollVar<T extends HTMLElement>(
  opts: { start?: number; end?: number; name?: string; rest?: number; onProgress?: (p: number) => void } = {},
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const { start = 1, end = 0, name = "--p", rest = 1, onProgress } = opts;
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.style.setProperty(name, String(rest));
      cb.current?.(rest);
      return;
    }
    let raf = 0;
    let last = -1;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * start; // top of element at this y → 0
      const to = vh * end - r.height; // top of element at this y → 1 (its bottom reached vh*end)
      const p = Math.min(1, Math.max(0, (from - r.top) / Math.max(1, from - to)));
      if (Math.abs(p - last) > 0.001) {
        last = p;
        el.style.setProperty(name, p.toFixed(4));
        cb.current?.(p);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [start, end, name, rest]);
  return ref;
}

/** Adds `is-in` to the element once it scrolls into view (and keeps it). */
export function useInView<T extends HTMLElement>(threshold = 0.35): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}
