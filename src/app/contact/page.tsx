import { site } from "@/content/site";
import { serviceOptions } from "@/lib/enquiry";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "./ContactForm";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Talk to Don’t Speak Digital about a new website, an online store or eCommerce consulting. Tell us where your business is and what you need.",
  path: "/contact",
});

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selected = serviceOptions.find((o) => o.value === service)?.value ?? "";
  return (
    <>
      <PageHero title="Let’s Talk About Your Business." lead="You don’t need a formal brief, or the right technical words. Tell us what you sell, what’s working and what isn’t." />
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <ContactForm key={selected} service={selected} />
          <div className="lg:pt-10">
            <h2 className="text-2xl tracking-tight">Prefer to speak to someone?</h2>
            <p className="mt-4"><a href={site.phoneHref} className="text-3xl font-bold tracking-tight text-bronze hover:underline">{site.phone}</a></p>
            <p className="mt-1 text-muted">{site.hours}</p>
            <p className="mt-5"><a href={`mailto:${site.email}`} className="text-lg font-semibold break-all underline underline-offset-4 hover:text-bronze">{site.email}</a></p>
            <h2 className="mt-12 border-t border-line pt-10 text-2xl tracking-tight">Helpful things to mention</h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-muted marker:text-bronze">
              <li>What you sell and who buys it</li>
              <li>The platform you use now, if you have one</li>
              <li>What you’d like to be different</li>
              <li>Any date you’re working towards</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
