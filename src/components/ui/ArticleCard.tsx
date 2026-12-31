import Link from "next/link";
import { readingTime, type Article } from "@/content/articles";
import { DraftTag } from "./DraftNote";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card bg-white p-7 transition-colors hover:bg-gold-soft md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-bronze">{article.category}</span>
        {article.status === "draft" && <DraftTag />}
      </div>
      <h2 className="mt-10 text-2xl leading-tight tracking-tight">
        <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0 after:rounded-card group-hover:underline">{article.title}</Link>
      </h2>
      <p className="mt-4 mb-8 text-muted">{article.excerpt}</p>
      <p className="mt-auto text-sm text-muted">{readingTime(article)} min read</p>
    </article>
  );
}
