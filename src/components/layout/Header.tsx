"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // On the homepage the header sits over the artwork: clear at the top, away while scrolling
  // down, and back on solid black as soon as someone scrolls up.
  const home = path === "/";
  const [top, setTop] = useState(true);
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!home) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setTop(y < 40);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 40);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? ("page" as const) : undefined;

  return (
    <header className={`top-0 z-50 text-white transition-[translate,background-color] duration-300 focus-within:translate-y-0 ${home ? "fixed inset-x-0" : "sticky"} ${home && top && !open ? "" : "bg-ink"} ${home && away && !open ? "-translate-y-full" : ""}`}>
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
          <Image src="/images/dsd.png" alt="Don’t Speak Digital home" width={430} height={290} sizes="92px" loading="eager" className="h-[62px] w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.slice(1, -1).map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)} className="py-2 font-semibold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" aria-current={current("/contact")} className="rounded-full bg-gold px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-gold-bright">Let’s talk</Link>
        </nav>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="-mr-2 inline-flex size-12 items-center justify-center lg:hidden">
          {open ? <X aria-hidden size={28} /> : <Menu aria-hidden size={28} />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-ink pb-8 shadow-xl lg:hidden">
        <ul className="wrap">
          {nav.map((item) => (
            <li key={item.href} className="border-t border-white/25">
              <Link href={item.href} aria-current={current(item.href)} onClick={() => setOpen(false)} className="block py-4 text-2xl font-bold tracking-tight aria-[current=page]:underline">{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
