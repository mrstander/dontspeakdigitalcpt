import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { site } from "@/content/site";
import { readingTime, visibleArticles, type Block } from "@/content/articles";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { DraftNote } from "@/components/ui/DraftNote";
import { FinalCta } from "@/components/ui/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => visibleArticles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = visibleArticles.find((x) => x.slug === slug);
  return a ? pageMeta({ title: a.title, description: a.excerpt, path: `/insights/${slug}`, index: a.status === "published" }) : {};
}

function Content({ block }: { block: Block }) {
  if ("h2" in block) return <h2 className="pt-6 text-2xl tracking-tight md:text-3xl">{block.h2}</h2>;
  if ("p" in block) return <p>{block.p}</p>;
  if ("list" in block) return <ul className="list-disc space-y-2.5 pl-6 marker:text-bronze">{block.list.map((l) => <li key={l}>{l}</li>)}</ul>;
  const { caption, head, rows } = block.table;
  return (
    <div className="rounded-card bg-white p-5 md:p-7">
      <table className="w-full text-base md:text-lg">
        <caption className="mb-3 text-left font-semibold">{caption}</caption>
        <thead><tr className="border-b-2 border-ink">{head.map((h, i) => (i ? <th key={h} scope="col" className="py-2 pl-3 text-right">{h}</th> : <td key="corner" />))}</tr></thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={label} className="border-b border-line last:border-0 last:text-xl last:font-bold last:text-bronze">
              <th scope="row" className="py-2.5 text-left font-[inherit]">{label}</th>
              {cells.map((c, i) => <td key={i} className="py-2.5 pl-3 text-right whitespace-nowrap tabular-nums">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = visibleArticles.find((x) => x.slug === slug);
  if (!a) notFound();
  const path = `/insights/${slug}`;
  return (
    <>
      <article>
        <PageHero title={a.title}>
          <p className="font-semibold">{a.category} · {readingTime(a)} min read{a.date && <> · <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-ZA", { dateStyle: "long", timeZone: "UTC" })}</time></>}</p>
        </PageHero>
        <div className="wrap max-w-[44rem] py-12 md:py-16">
          <Link href="/insights" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-bronze"><ArrowLeft aria-hidden size={18} /> All insights</Link>
          {a.status === "draft" && <div className="mt-5"><DraftNote>This article still needs a final review before it’s published.</DraftNote></div>}
          <div className="mt-8 space-y-5 text-lead">{a.body.map((b, i) => <Content key={i} block={b} />)}</div>
        </div>
      </article>
      <FinalCta title="Want a second opinion on your store?" text="Tell us what you’re seeing. We’ll help you work out what to do first." />
      <JsonLd data={breadcrumbs([{ name: "Insights", path: "/insights" }, { name: a.title, path }])} />
      {a.status === "published" && a.date && <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.excerpt, datePublished: a.date, author: { "@type": "Person", name: site.founder }, publisher: { "@id": `${site.url}/#business` }, mainEntityOfPage: `${site.url}${path}` }} />}
    </>
  );
}
