"use client";

import { useState } from "react";
import { translations } from "@/content/site";
import { Bubble } from "@/components/ui/Bubble";

export function Translator() {
  const [active, setActive] = useState(0);
  const { term, jargon, plain } = translations[active];
  return (
    <section aria-label="Digital jargon, translated">
      <div aria-live="polite">
        <Bubble tone="coal" tail="right" className="ml-auto w-[88%] px-6 py-5 md:px-7">
          <p className="text-sm text-fog">Digital-speak</p>
          <p className="mt-1 min-h-14 text-lg leading-snug font-medium">{jargon}</p>
        </Bubble>
        <div key={term} className="pop mt-11">
          <Bubble tone="gold" tail="left" className="px-6 py-6 md:px-8 md:py-8">
            <p className="font-semibold">What we’d say</p>
            <p className="mt-2 min-h-[7.5rem] text-2xl leading-tight font-bold tracking-tight md:text-[2rem]">{plain}</p>
          </Bubble>
        </div>
      </div>
      <p id="translate-label" className="mt-14 font-semibold">Pick a phrase to translate</p>
      <div role="group" aria-labelledby="translate-label" className="mt-3 flex flex-wrap gap-2">
        {translations.map((t, i) => (
          <button key={t.term} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="min-h-11 rounded-full border border-white/60 px-4 text-[0.95rem] font-semibold transition-colors hover:bg-white/15 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink">
            {t.term}
          </button>
        ))}
      </div>
    </section>
  );
}
