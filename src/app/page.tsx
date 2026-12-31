import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./home.css";
import { experience, experienceNote } from "@/content/site";
import { homeServices } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Approach } from "@/components/ui/Approach";
import { PortalHero } from "@/components/home/PortalHero";
import { OrderScene } from "@/components/home/OrderScene";
import { Translator } from "@/components/home/Translator";
import { FloatingCta } from "@/components/home/FloatingCta";

export const metadata = pageMeta({
  title: "Don’t Speak Digital | eCommerce Consulting & Web Development, South Africa",
  description: "We help South African businesses build, manage and grow online. eCommerce consulting, Shopify and WooCommerce development, merchandising and reporting.",
  path: "/",
});

const pillars = [
  ["Strategy", "Know who you’re selling to, what makes you money and what to do first."],
  ["Experience", "Make it easy to find the right product, trust it and pay for it."],
  ["Performance", "Watch profit, stock and conversion together, not sales on their own."],
  ["Growth", "Spend more only once the basics can carry it."],
];

const audiences = [
  { title: "Starting Your Digital Journey?", text: "You need a professional website or online store, and someone to call when something needs changing.", cta: "Build Your Online Presence", href: "/services#website-development", art: "phone", dark: false },
  { title: "Ready to Grow Your eCommerce Business?", text: "You already sell online and need sharper trading, better reporting or experienced support behind the scenes.", cta: "Explore eCommerce Consulting", href: "/services#ecommerce-consulting", art: "chart", dark: true },
];

export default function Home() {
  return (
    <>
      <PortalHero />

      <section aria-label="What good eCommerce needs" className="bg-ink pb-24 text-white md:pb-32">
        <dl className="wrap grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(([title, text]) => <div key={title} className="border-t border-gold pt-5"><dt className="text-2xl font-bold tracking-tight">{title}</dt><dd className="mt-2 text-fog">{text}</dd></div>)}
        </dl>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
            <h2 className="text-[clamp(2.75rem,7vw,6.5rem)] leading-none font-semibold tracking-[-0.055em]">What we do</h2>
            <p className="max-w-md text-lead text-muted lg:justify-self-end">Some clients need their first website. Others need a stronger online operation. We do both, and we know how each affects the other.</p>
          </div>
          <ul className="mt-14 border-t-2 border-ink md:mt-20">
            {homeServices.map(({ name, icon: Icon, slug, text }) => (
              <li key={name} className="service-row grid grid-cols-[2.75rem_1fr] items-center gap-x-4 gap-y-2 border-b border-line py-7 md:grid-cols-[4rem_1.25fr_1fr_2rem] md:gap-x-6 md:py-9">
                <Icon aria-hidden size={32} strokeWidth={1.5} className="text-bronze" />
                <h3 className="text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
                  <Link href={`/services#${slug}`} className="after:absolute after:inset-0">{name}</Link>
                </h3>
                <p className="col-start-2 text-muted md:col-start-auto">{text}</p>
                <ArrowUpRight aria-hidden size={28} className="hidden md:block" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <OrderScene />

      <section className="band bg-ink text-white">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[clamp(2.75rem,6.2vw,6rem)] leading-[0.98] font-semibold tracking-[-0.055em]">You don’t have to speak digital.</h2>
            <p className="mt-7 max-w-md text-lead text-fog">That’s our job. Pick a phrase you’ve heard in a meeting and we’ll tell you what it means for your business.</p>
          </div>
          <Translator />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="text-title">Built on real experience</h2>
            <p className="text-lead text-muted">Don’t Speak Digital was founded by Gavin Stander, who started out building websites and went on to manage eCommerce for established retail brands. That covers the platform, the promotions, the stock and the monthly numbers.</p>
          </div>
          <h3 className="mt-16 text-lg">Where Gavin has worked</h3>
          <ul className="mt-4 border-t-2 border-ink">
            {experience.map((e) => (
              <li key={e.company} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-line py-6 md:py-8">
                <span className="reveal text-[clamp(2.1rem,7vw,6.25rem)] leading-none font-semibold tracking-[-0.055em]">{e.company}</span>
                <span className="text-muted">{e.role}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-2xl text-muted">{experienceNote}</p>
            <Button href="/about#founder">Meet the Founder</Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="who" className="pb-20 md:pb-32">
        <div className="wrap">
          <h2 id="who" className="text-title">Who we help</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {audiences.map((a) => (
              <div key={a.title} className={`flex flex-col overflow-hidden rounded-[2rem] ${a.dark ? "bg-ink text-white" : "bg-gold-soft"}`}>
                <div className="p-7 md:p-11">
                  <h3 className="max-w-md text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.04] font-semibold tracking-[-0.04em]">{a.title}</h3>
                  <p className={`mt-4 max-w-md text-lead ${a.dark ? "text-fog" : "text-muted"}`}>{a.text}</p>
                  <div className="mt-7"><Button href={a.href}>{a.cta}</Button></div>
                </div>
                <Image src={`/images/scenes/${a.art}.webp`} alt="" width={1300} height={1300} sizes="(min-width: 1024px) 560px, 90vw" className="drift mx-auto mt-auto -mb-6 w-[88%] max-w-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Approach />

      <section id="closing" className="overflow-hidden bg-ink pt-20 pb-24 text-white md:pt-28 md:pb-32">
        <div className="wrap">
          <p className="howzit">Howzit.</p>
          <div className="mt-8 grid items-center gap-6 lg:grid-cols-2">
            <Image src="/images/scenes/balloon.webp" alt="" width={1500} height={1200} sizes="(min-width: 1024px) 560px, 70vw" className="float-in relative -mt-[8vw] ml-auto w-[68%] max-w-[36rem] lg:order-2 lg:-mt-24 lg:w-full" />
            <div>
              <h2 className="text-title">Let’s Build Something That Works.</h2>
              <p className="mt-5 max-w-xl text-lead text-fog">Whether you’re launching your first website or looking to take your eCommerce business further, we’re ready to help.</p>
              <div className="mt-8"><Button href="/contact">Start a Conversation</Button></div>
            </div>
          </div>
        </div>
      </section>

      <FloatingCta />
    </>
  );
}
