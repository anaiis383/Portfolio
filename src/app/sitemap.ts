import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { routing } from "@/i18n/routing";
import { site } from "@/data/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const paths = ["", "/contact", ...projects.map((p) => `/projects/${p.slug}`)];

  return routing.locales.flatMap((l) =>
    paths.map((p) => ({ url: `${site.url}/${l}${p}` })),
  );
}