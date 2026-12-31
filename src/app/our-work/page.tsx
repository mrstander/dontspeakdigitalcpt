import { projects } from "@/content/work";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FinalCta } from "@/components/ui/FinalCta";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Websites and online stores by Don’t Speak Digital, for South African businesses in wine, travel, property, photography and events.",
  path: "/our-work",
});

const featured = projects.filter((p) => p.image);
const more = projects.filter((p) => !p.image);

export default function OurWork() {
  return (
    <>
      <PageHero title="Our work." lead="Some of the websites and online stores we’ve built." />

      <section aria-label="Projects" className="band">
        <div className="wrap">
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
            {featured.map((p, i) => <ProjectCard key={p.slug} project={p} eager={i < 2} />)}
            {more.length > 0 && (
              <div className="md:self-center">
                <h2 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Also by us</h2>
                <ul className="mt-5 space-y-4">
                  {more.map((p) => <li key={p.slug}><h3 className="font-semibold">{p.title}</h3><p className="text-muted">{p.description}</p></li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <FinalCta title="Could yours be next?" text="Tell us what you’re building, fixing or trying to grow." cta="Tell Us About It" />
    </>
  );
}
