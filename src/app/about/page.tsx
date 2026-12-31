import Image from "next/image";
import { experience, experienceNote, site, tools } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Bubble } from "@/components/ui/Bubble";
import { Approach } from "@/components/ui/Approach";
import { FinalCta } from "@/components/ui/FinalCta";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = pageMeta({
  title: "About Us",
  description: "Don’t Speak Digital combines hands-on web development with real retail eCommerce experience. Meet founder Gavin Stander and see how we work.",
  path: "/about",
});

const different = [
  { q: "“Can you make the homepage look better?”", a: "Yes. We’ll also ask what it needs to sell, and whether there’s enough stock to sell it." },
  { q: "“Should we run a 30% off promotion?”", a: "Let’s work out what’s left after the discount, delivery and advertising before we decide." },
  { q: "“Do we need a new platform?”", a: "Maybe. Often the problem is the process around the platform, and that’s cheaper to fix." },
];

const values = [
  ["Say it plainly", "If we can’t explain it in everyday language, we haven’t understood it well enough."],
  ["Mind the margin", "We treat your budget and your profit as carefully as your design."],
  ["Be honest about fit", "If you don’t need something, or we’re not the right people for it, we’ll tell you."],
  ["Leave you in control", "You own your website and accounts, and you’ll know how to use them."],
];

export default function About() {
  return (
    <>
      <PageHero title="Digital Expertise. Real Retail Experience." lead="We understand both the technology behind eCommerce and the business of making it successful." />

      <section className="band bg-white">
        <div className="wrap grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <h2 className="text-title">Our story</h2>
          <div className="max-w-2xl space-y-5 text-lead">
            <p>Don’t Speak Digital started with a simple job: helping small businesses get online. That meant designing websites, building in WordPress and setting up online stores for owners who had plenty to do already.</p>
            <p>Over time, the questions changed. Launching a store was one thing. Then came the harder part: which products to push, how to plan a promotion, why the stock was wrong and where the profit had gone.</p>
            <p>Gavin was working on those same questions inside established retail businesses. That experience now shapes what we offer. We still build websites, and we also help businesses run and improve what happens behind them.</p>
            <p>The name still fits. You shouldn’t have to speak digital to make good decisions about your own business.</p>
          </div>
        </div>
      </section>

      <section id="founder" className="band">
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            {site.founderPhoto ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-card"><Image src={site.founderPhoto} alt="Gavin Stander, founder of Don’t Speak Digital" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" /></div>
            ) : (
              <div className="flex aspect-[4/3] items-end rounded-card border-2 border-dashed border-ink/40 p-7 text-muted lg:aspect-[4/5]">Placeholder: photo of Gavin Stander to be added</div>
            )}
            <div>
              <h2 className="text-title">Meet the founder</h2>
              <p className="mt-2 text-lead font-semibold text-bronze">Gavin Stander</p>
              <div className="mt-6 max-w-2xl space-y-5 text-lead">
                <p>Gavin began as a freelance WordPress developer and graphic designer, then moved into retail: first building websites, later managing the eCommerce operations behind them.</p>
                <p>That background makes it possible to talk to a developer about a template, a buyer about stock cover and a finance manager about gross profit, and to see how a decision in one of those conversations affects the others.</p>
                <p>For you, that means advice that takes the whole business into account, from someone who can also help get it done.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section id="experience" className="band bg-white">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className="text-title">Built on real experience</h2>
            <p className="text-lead text-muted">Before advising other businesses, Gavin worked inside established retail brands. That covers the platform, the promotions, the stock and the monthly numbers.</p>
          </div>
          <h3 className="mt-14 text-lg">Where Gavin has worked</h3>
          <ul className="mt-4 border-t-2 border-ink">
            {experience.map((e) => (
              <li key={e.company} className="grid gap-x-12 gap-y-4 border-b border-line py-8 md:py-10 lg:grid-cols-[1.7fr_1fr] lg:items-center">
                <span className="reveal text-[clamp(2.1rem,6vw,5.25rem)] leading-none font-semibold tracking-[-0.055em]">{e.company}</span>
                <div>
                  <p className="font-semibold text-bronze">{e.role}</p>
                  <p className="mt-1.5 text-lead">{e.lesson}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-muted">{experienceNote}</p>
          <h3 className="mt-14 text-xl">Tools Gavin has worked with</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{tools.map((t) => <li key={t} className="rounded-full border border-ink/25 px-4 py-1.5 font-medium">{t}</li>)}</ul>
        </div>
      </section>

      <section className="band bg-ink text-white">
        <div className="wrap">
          <h2 className="max-w-3xl text-title">What makes us different</h2>
          <p className="mt-5 max-w-2xl text-lead text-fog">We build, and we understand trading. It changes the way we answer ordinary questions.</p>
          <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-3">
            {different.map((d) => (
              <div key={d.q} className="reveal flex flex-col">
                <p className="mb-5 font-semibold text-fog">{d.q}</p>
                <Bubble tone="gold" className="flex-1 p-7"><p className="text-xl leading-snug font-bold tracking-tight">{d.a}</p></Bubble>
              </div>
            ))}
          </div>
          <div className="mt-20"><Button href="/services">See how we can help</Button></div>
        </div>
      </section>

      <Approach />

      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <h2 className="text-title">Our values</h2>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {values.map(([t, d]) => <div key={t}><dt className="text-2xl font-bold tracking-tight">{t}</dt><dd className="mt-2 text-muted">{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <FinalCta title="Let’s work together" text="Tell us where your business is now and where you’d like it to go. We’ll tell you honestly whether we can help." />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: site.founder, jobTitle: "Founder", worksFor: { "@id": `${site.url}/#business` }, knowsAbout: ["eCommerce management", "Digital merchandising", "Web development", "Commercial trading"] }} />
    </>
  );
}
