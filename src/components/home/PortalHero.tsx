import { getImageProps } from "next/image";
import { Button } from "@/components/ui/Button";
import { Scene } from "./Scene";

const statement = "Behind the storefront there’s stock to count, prices to set, promotions to plan and parcels to get out on time. We help you run all of it.";

/** Different artwork for wide and tall screens, loaded early because it is the first thing people see. */
function Art({ name, className }: { name: string; className: string }) {
  const common = { alt: "", sizes: "100vw", loading: "eager" as const, fetchPriority: "high" as const };
  const wide = getImageProps({ ...common, src: `/images/scenes/${name}-d.webp`, width: 2400, height: 1500 }).props;
  const tall = getImageProps({ ...common, src: `/images/scenes/${name}-m.webp`, width: 1080, height: 2160 }).props;
  return (
    <picture>
      <source media="(max-aspect-ratio: 4/5)" srcSet={tall.srcSet} sizes="100vw" />
      <img {...wide} alt="" className={className} />
    </picture>
  );
}

export function PortalHero() {
  const words = statement.split(" ");
  return (
    <Scene label="Introduction" className="portal bg-ink text-white">
      <div className="portal-view" aria-hidden>
        <Art name="world" className="portal-world" />
        <div className="portal-dim" />
        <Art name="portal" className="portal-frame" />
        <div className="portal-shade" />
        <div className="portal-flood" />
      </div>

      <div className="portal-copy wrap">
        <h1 className="contents">
          <span className="portal-a">We Don’t Just Build Websites.</span>{" "}
          <span className="portal-b">We Build Better Digital Businesses.</span>
        </h1>
        <div className="portal-c">
          <p className="max-w-sm font-medium">From website development to eCommerce strategy and performance optimisation, we help South African businesses build, manage and grow successful online operations.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button href="/contact">Let’s Talk About Your Business</Button>
            <Button href="/services" variant="outline">Explore Our Services</Button>
          </div>
        </div>
      </div>

      <div className="portal-inside wrap">
        <h2 className="max-w-3xl text-lead font-semibold">Your Website Is Only Part of the Business.</h2>
        <p className="mt-5 max-w-5xl text-[clamp(1.75rem,4.3vw,4rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
          {words.map((word, i) => <span key={i} className="lit" style={{ "--i": i / words.length } as React.CSSProperties}>{word}{i < words.length - 1 && " "}</span>)}
        </p>
      </div>
    </Scene>
  );
}
