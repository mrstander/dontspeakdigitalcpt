"use client";

import { useEffect, useRef } from "react";

/**
 * A tall section with a pinned stage. Writes scroll progress (0 to 1) to the CSS variable --p,
 * and home.css turns that into movement. Visitors who prefer reduced motion get a static layout.
 */
export function Scene({ className = "", label, children }: { className?: string; label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px)" /* keep in step with home.css */);
    if (!el) return;
    let frame = 0;
    let current = -1;
    let visible = false;

    const tick = () => {
      frame = 0;
      if (!visible || reduce.matches) return;
      const distance = el.offsetHeight - window.innerHeight;
      const target = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(1, distance)));
      current = current < 0 ? target : current + (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0004) current = target;
      el.style.setProperty("--p", current.toFixed(4));
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); }, { rootMargin: "20%" });
    const onPreference = () => { if (reduce.matches) el.style.removeProperty("--p"); else request(); };

    observer.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduce.addEventListener("change", onPreference);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", onPreference);
    };
  }, []);

  return (
    <section ref={ref} aria-label={label} className={`scene ${className}`}>
      <div className="stage">{children}</div>
    </section>
  );
}
