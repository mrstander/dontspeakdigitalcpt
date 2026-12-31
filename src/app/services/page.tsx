import { Check } from "lucide-react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/ui/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = pageMeta({
  title: "Services: eCommerce Consulting, Websites & Reporting",
  description: "eCommerce strategy, website development, fractional eCommerce management, Power BI reporting, optimisation and automation for South African businesses.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <PageHero title="Build it. Run it. Make it work better." lead="Start with the help you need now. Whether that’s a first website or senior support for a store that’s already trading, you’ll deal with people who understand both sides.">
        <div className="flex flex-wrap gap-3">
          <Button href="#website-development">I need a website or store</Button>
          <Button href="#ecommerce-consulting" variant="outline">I want to grow my store</Button>
        </div>
      </PageHero>

      <div className="wrap lg:grid lg:grid-cols-[15rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 mt-24 space-y-1 border-l-2 border-line">
            {services.map((s) => <li key={s.slug}><a href={`#${s.slug}`} className="-ml-0.5 block border-l-2 border-transparent py-2 pl-5 font-semibold text-muted hover:border-gold hover:text-bronze">{s.name}</a></li>)}
          </ul>
        </nav>
        <div>
          {services.map(({ slug, name, icon: Icon, headline, description, deliverables, benefits, cta }) => (
            <section key={slug} id={slug} aria-labelledby={`${slug}-title`} className="border-b border-line py-16 last:border-0 md:py-24">
              <div className="flex items-center gap-3 text-bronze"><Icon aria-hidden size={28} strokeWidth={1.7} /><h2 id={`${slug}-title`} className="text-lg">{name}</h2></div>
              <p className="mt-5 max-w-3xl text-title font-bold text-balance">{headline}</p>
              <p className="mt-5 max-w-2xl text-lead text-muted">{description}</p>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                <div className="rounded-card bg-white p-7">
                  <h3 className="text-lg">What we can deliver</h3>
                  <ul className="mt-4 space-y-2.5">{deliverables.map((d) => <li key={d} className="flex gap-3"><Check aria-hidden size={20} className="mt-0.5 shrink-0 text-bronze" />{d}</li>)}</ul>
                </div>
                <div className="flex flex-col rounded-card bg-gold-soft p-7">
                  <h3 className="text-lg">What it does for your business</h3>
                  <ul className="mt-4 space-y-4 text-xl leading-snug font-bold tracking-tight">{benefits.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="mt-auto pt-9"><Button href={`/contact?service=${slug}`}>{cta}</Button></div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <FinalCta title="Not sure which one you need?" text="That’s normal. Tell us what’s frustrating you about your website or store, and we’ll suggest a sensible place to start." />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": services.map((s) => ({ "@type": "Service", name: s.name, description: s.description, url: `${site.url}/services#${s.slug}`, provider: { "@id": `${site.url}/#business` }, areaServed: { "@type": "Country", name: "South Africa" } })) }} />
    </>
  );
}
