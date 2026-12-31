import { site } from "./site";

/**
 * Agency projects. To publish a case study: fill in the null fields with facts the
 * client has approved, then change status to "published".
 */
export type Project = {
  slug: string;
  title: string;
  type: string;
  description: string;
  url: string | null;
  image: string | null; // desktop view, 1440 x 900
  technologies: string[] | null;
  status: "draft" | "published";
  challenge: string | null;
  scope: string | null;
  approach: string | null;
  solutions: string[] | null;
  results: string | null; // verified results only
};

const draft = { status: "draft" as const, technologies: null, challenge: null, scope: null, approach: null, solutions: null, results: null };

export const projects: Project[] = [
  { ...draft, slug: "cape-point-vineyards", title: "Cape Point Vineyards", type: "Full digital solution", description: "Website for a wine estate that brings its wine, restaurants, events, market and accommodation together.", url: "https://cpv.co.za/", image: "/images/work/cape-point-vineyards-desktop.jpg" },
  { ...draft, slug: "nama-sands", title: "Nama Sands", type: "Custom website", description: "Website for a private luxury villa on a safari reserve in the Western Cape.", url: "https://www.namasands.co.za/", image: "/images/work/nama-sands-desktop.jpg", technologies: ["Next.js"] },
  { ...draft, slug: "sigma-photo", title: "Sigma South Africa", type: "eCommerce website", description: "Online home for Sigma’s lenses and cameras in South Africa.", url: "https://www.sigmaphoto.co.za", image: "/images/work/sigma-photo-desktop.jpg" },
  { ...draft, slug: "fly-safari-skies", title: "Fly Safari Skies", type: "Landing page and backend system", description: "Launch site for a safari air charter service, with a custom backend.", url: "https://flysafariskies.com/", image: "/images/work/fly-safari-skies-desktop.jpg" },
  { ...draft, slug: "sellhome", title: "Sellhome", type: "Property listings website", description: "A platform where homeowners list and sell property privately.", url: "https://www.sellhome.co.za/", image: "/images/work/sellhome-desktop.jpg", technologies: ["WordPress"] },
  { ...draft, slug: "silva-villa", title: "Silva Villa", type: "Hotel website", description: "Website for a luxury guest villa, with online booking through NightsBridge.", url: "https://www.silvavilla.co.za", image: "/images/work/silva-villa-desktop.jpg", technologies: ["NightsBridge booking widget"] },
  { ...draft, slug: "sound360", title: "Sound360", type: "Custom website", description: "Website for an audiovisual and event production company in Cape Town.", url: "https://www.sound360.co.za/", image: "/images/work/sound360-desktop.jpg", technologies: ["Next.js"] },
  // www.senseofsafari.com did not respond when checked, so it isn't linked.
  { ...draft, slug: "sense-of-safari", title: "Sense of Safari", type: "Travel blog", description: "A full-featured travel and safari blog.", url: null, image: null, technologies: ["WordPress"] },
  // www.animenow.co.za failed with a security certificate error when checked, so it isn't linked.
  { ...draft, slug: "anime-now", title: "Anime Now", type: "Online store", description: "A print-on-demand online store.", url: null, image: null, technologies: ["Shopify"] },
];

export const visibleCaseStudies = projects.filter((p) => p.status === "published" || site.showDrafts);
