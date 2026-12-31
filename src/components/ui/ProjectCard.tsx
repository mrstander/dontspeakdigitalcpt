import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { visibleCaseStudies, type Project } from "@/content/work";

/** One project: a screenshot, its name and a short description. The whole card opens the live site. */
export function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <article>
      <div className="group relative">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <Image src={project.image!} alt="" width={1440} height={900} sizes="(min-width: 1280px) 600px, (min-width: 768px) 48vw, 92vw" loading={eager ? "eager" : "lazy"} className="w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.02]" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 after:absolute after:inset-0 after:rounded-2xl group-hover:underline">
              {project.title}<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight aria-hidden size={22} className="text-bronze" />
            </a>
          ) : project.title}
        </h2>
        <p className="mt-2 max-w-md text-muted">{project.description}</p>
      </div>
      {visibleCaseStudies.includes(project) && (
        <Link href={`/our-work/${project.slug}`} className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Read the case study<span className="sr-only"> for {project.title}</span></Link>
      )}
    </article>
  );
}
