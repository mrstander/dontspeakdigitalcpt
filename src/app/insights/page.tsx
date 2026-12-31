import { categories, visibleArticles } from "@/content/articles";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FinalCta } from "@/components/ui/FinalCta";
import { ArticleGrid } from "./ArticleGrid";

export const metadata = pageMeta({
  title: "Insights",
  description: "Practical, plain-language articles on eCommerce strategy, Shopify, merchandising, reporting and running a better online store in South Africa.",
  path: "/insights",
});

export default function Insights() {
  const upcoming = categories.filter((c) => !visibleArticles.some((a) => a.category === c));
  return (
    <>
      <PageHero title="Useful things, plainly said." lead="Practical thinking on running a better online business, with checks and sums you can use this week." />
      <section className="band">
        <div className="wrap">
          {visibleArticles.length ? <ArticleGrid articles={visibleArticles} /> : <p className="text-lead">Our first articles are on the way.</p>}
          {upcoming.length > 0 && <p className="mt-10 max-w-2xl text-muted">We also plan to write about {new Intl.ListFormat("en-ZA").format(upcoming)}.</p>}
        </div>
      </section>
      <FinalCta title="Rather talk it through?" text="Bring us the question you’re stuck on. We’ll give you a straight answer." />
    </>
  );
}
