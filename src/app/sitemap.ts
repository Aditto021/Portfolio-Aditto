import type { MetadataRoute } from "next";
import { projects } from "@/content";
import { siteUrl } from "@/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const root = siteUrl();
  return ["/", "/work", ...projects.map((project) => "/work/" + project.slug)].map((path) => ({ url: new URL(path, root).href }));
}
