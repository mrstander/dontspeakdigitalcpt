"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Keeps the main action within reach. On small screens it only appears when scrolling up, so it never covers what someone is reading. */
export function FloatingCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const small = window.matchMedia("(max-width: 1023px)");
    let last = window.scrollY;
    let up = false;
    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) >= 6) { up = y < last; last = y; }
      const end = document.getElementById("closing")?.getBoundingClientRect().top ?? Infinity;
      setShow((up || !small.matches) && y > window.innerHeight * 0.9 && end > window.innerHeight * 0.75);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div inert={!show} className={`pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center transition-[translate,opacity] duration-300 ${show ? "" : "translate-y-24 opacity-0"}`}>
      <Link href="/contact" className="group pointer-events-auto inline-flex min-h-13 items-center gap-3 rounded-full bg-gold py-2 pr-2 pl-6 font-semibold text-ink shadow-[0_10px_30px_rgb(12_11_10/0.35)] focus-visible:outline-ink focus-visible:ring-[7px] focus-visible:ring-white">
        Let’s talk <span className="flex size-9 items-center justify-center rounded-full bg-ink text-gold transition-transform group-hover:translate-x-0.5"><ArrowRight aria-hidden size={18} /></span>
      </Link>
    </div>
  );
}
