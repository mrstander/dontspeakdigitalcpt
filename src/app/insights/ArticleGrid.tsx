"use client";

import { useState } from "react";
import type { Article } from "@/content/articles";
import { ArticleCard } from "@/components/ui/ArticleCard";

export function ArticleGrid({ articles }: { articles: Article[] }) {
  const [filter, setFilter] = useState("All");
  const options = ["All", ...new Set(articles.map((a) => a.category))];
  const shown = articles.filter((a) => filter === "All" || a.category === filter);
  return (
    <>
      <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === filter} onClick={() => setFilter(o)} className="min-h-11 rounded-full border border-ink/30 px-5 font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">{o}</button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{shown.length} {shown.length === 1 ? "article" : "articles"} shown</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{shown.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
    </>
  );
}
