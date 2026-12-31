import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMeta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, locale: "en_ZA", type: "website", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
    robots: index ? undefined : { index: false, follow: true },
  };
}

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${site.url}${item.path}` })),
});
