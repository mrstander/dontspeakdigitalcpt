import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

const link = "inline-block py-1.5 hover:text-white hover:underline underline-offset-4";

export function Footer() {
  return (
    <footer className="bg-ink pb-10 text-fog">
      <div className="wrap grid gap-12 border-t border-white/15 pt-14 md:grid-cols-2 lg:grid-cols-[1.5fr_.7fr_1.2fr_1.2fr]">
        <div>
          <Image src="/images/dsd.png" alt="Don’t Speak Digital" width={430} height={290} sizes="130px" className="h-[88px] w-auto" />
          <p className="mt-6 max-w-xs">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 font-semibold text-white">Pages</h2>
          <ul>{nav.map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="mb-3 font-semibold text-white">Services</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link className={link} href={`/services#${s.slug}`}>{s.name}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 font-semibold text-white">Get in touch</h2>
          <a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a><br />
          <a className={link} href={site.phoneHref}>{site.phone}</a>
          <p className="py-1.5">{site.hours}</p>
        </div>
      </div>
      <div className="wrap mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-sm">
        <p>© {new Date().getFullYear()} {site.name}, South Africa</p>
        <div className="flex gap-6"><Link className={link} href="/privacy">Privacy policy</Link><Link className={link} href="/terms">Website terms</Link></div>
      </div>
    </footer>
  );
}
