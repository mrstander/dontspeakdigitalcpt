import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { visibleCaseStudies } from "@/content/work";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { DraftNote } from "@/components/ui/DraftNote";
import { FinalCta } from "@/components/ui/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => visibleCaseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = visibleCaseStudies.find((x) => x.slug === slug);
  return p ? pageMeta({ title: `${p.title} case study`, description: p.description, path: `/our-work/${slug}`, index: p.status === "published" }) : {};
}

const Todo = ({ children }: { children: string }) => <span className="block rounded-xl border border-dashed border-ink/40 px-5 py-4 text-muted">Placeholder: {children}</span>;

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = visibleCaseStudies.find((x) => x.slug === slug);
  if (!p) notFound();

  const sections: [string, React.ReactNode][] = [
    ["Project overview", p.description],
    ["Business challenge", p.challenge ?? <Todo>what the client needed to solve, in their words.</Todo>],
    ["Scope of involvement", p.scope ?? <Todo>exactly what Don’t Speak Digital was responsible for.</Todo>],
    ["Approach", p.approach ?? <Todo>the main decisions made, and why.</Todo>],
    ["Solutions implemented", p.solutions ? <ul className="list-disc space-y-2 pl-5">{p.solutions.map((s) => <li key={s}>{s}</li>)}</ul> : <Todo>the features and improvements delivered.</Todo>],
    ["Results", p.results ?? <Todo>verified, client-approved results only. Remove this section if there are none.</Todo>],
    ["Technologies used", p.technologies?.join(", ") ?? <Todo>platform and tools to be confirmed.</Todo>],
  ];

  return (
    <>
      <PageHero title={p.title} lead={p.type}>
        {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4">Visit the website<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight aria-hidden size={18} /></a>}
      </PageHero>
      <div className="wrap max-w-4xl py-14 md:py-20">
        <Link href="/our-work" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-bronze"><ArrowLeft aria-hidden size={18} /> All work</Link>
        {p.status === "draft" && <div className="mt-6"><DraftNote>This case study is still being written. Sections marked “Placeholder” need confirmed information.</DraftNote></div>}
        {p.image && <Image src={p.image} alt={`Homepage of the ${p.title} website`} width={1440} height={900} sizes="(min-width: 900px) 896px, 100vw" className="mt-10 aspect-[16/10] w-full rounded-card object-cover object-top" />}
        <div className="mt-6">
          {sections.map(([title, content]) => (
            <section key={title} className="grid gap-3 border-b border-line py-9 last:border-0 md:grid-cols-[14rem_1fr] md:gap-8">
              <h2 className="text-xl">{title}</h2>
              <div className="text-lead">{content}</div>
            </section>
          ))}
        </div>
      </div>
      <FinalCta />
      <JsonLd data={breadcrumbs([{ name: "Our Work", path: "/our-work" }, { name: p.title, path: `/our-work/${slug}` }])} />
    </>
  );
}
