import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { articles } from "@/content/articles";
import { projects } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/our-work", "/insights", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: site.url + p })),
    ...projects.filter((p) => p.status === "published").map((p) => ({ url: `${site.url}/our-work/${p.slug}` })),
    ...articles.filter((a) => a.status === "published").map((a) => ({ url: `${site.url}/insights/${a.slug}`, lastModified: a.date ?? undefined })),
  ];
}
