import { experience, experienceNote } from "@/content/site";
import { projects } from "@/content/work";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FinalCta } from "@/components/ui/FinalCta";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Websites and online stores by Don’t Speak Digital, alongside founder Gavin Stander’s professional eCommerce experience in South African retail.",
  path: "/our-work",
});

export default function OurWork() {
  return (
    <>
      <PageHero title="Work we’ve built. Experience we bring." lead="There are two parts to our background: projects delivered by Don’t Speak Digital, and our founder’s career in retail eCommerce. We keep them separate so you know exactly what you’re looking at.">
        <div className="flex flex-wrap gap-3">
          <Button href="#projects">Agency projects</Button>
          <Button href="#experience" variant="outline">Professional experience</Button>
        </div>
      </PageHero>

      <section id="projects" className="band">
        <div className="wrap">
          <h2 className="text-title">Don’t Speak Digital projects</h2>
          <p className="mt-4 max-w-2xl text-lead text-muted">Websites and stores for businesses in travel, property, wine, events and retail.</p>
          <div className="mt-12 grid gap-x-6 gap-y-16 md:grid-cols-2">
            {projects.map((p, i) => <ProjectCard key={p.slug} project={p} wide={i === 0} />)}
          </div>
        </div>
      </section>

      <section id="experience" className="band bg-white">
        <div className="wrap">
          <h2 className="text-title">Professional experience</h2>
          <p className="mt-4 max-w-3xl text-lead text-muted">Roles held by founder Gavin Stander. {experienceNote}</p>
          <div className="mt-12 border-t-2 border-ink">
            {experience.map((e) => (
              <article key={e.company} className="grid gap-5 border-b border-line py-10 lg:grid-cols-2 lg:gap-16">
                <div>
                  <h3 className="text-3xl tracking-tight md:text-4xl">{e.company}</h3>
                  <p className="mt-2 font-semibold text-bronze">{e.role}, employed position</p>
                </div>
                <div>
                  <p className="text-lead">{e.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">{e.areas.map((a) => <li key={a} className="rounded-full bg-paper px-4 py-1.5 font-medium">{a}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCta title="Have a project in mind?" text="Tell us what you’re building, fixing or trying to grow." cta="Tell Us About It" />
    </>
  );
}
