import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { visibleCaseStudies, type Project } from "@/content/work";

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const hasCaseStudy = visibleCaseStudies.includes(project);
  return (
    <article className={`reveal flex flex-col ${wide ? "md:col-span-2" : ""}`}>
      <div className={`relative overflow-hidden rounded-card bg-ink ${wide ? "aspect-[16/10] md:aspect-[2/1]" : "aspect-[16/10]"}`}>
        {project.image ? (
          <Image src={project.image} alt={`Homepage of the ${project.title} website`} fill sizes={wide ? "(min-width: 1280px) 1240px, 100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover object-top" />
        ) : (
          <div aria-hidden className="flex h-full items-end bg-gold p-8 text-title font-bold text-ink">{project.title}</div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div className="max-w-md">
          <h3 className="text-2xl tracking-tight">{project.title}</h3>
          <p className="mt-1 font-semibold text-bronze">{project.type}</p>
          <p className="mt-2 text-muted">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 font-semibold">
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 hover:text-bronze">
              Visit site<span className="sr-only">: {project.title} (opens in a new tab)</span> <ArrowUpRight aria-hidden size={18} />
            </a>
          )}
          {hasCaseStudy && (
            <Link href={`/our-work/${project.slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-bronze">
              Case study<span className="sr-only"> for {project.title}</span>{project.status === "draft" && <>&nbsp;(draft)</>}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
