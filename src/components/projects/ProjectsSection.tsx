import { getLocale, getTranslations } from "next-intl/server";
import { getProjects, type Locale } from "@/lib/projects";
import ProjectsGallery from "./ProjectsGallery";

export default async function ProjectsSection() {
  const t = await getTranslations("projects");
  const locale = (await getLocale()) as Locale;
  const projects = await getProjects();

  const items = projects.map((p) => ({
    slug: p.slug,
    title: p.title[locale],
    tech: p.tech,
    year: p.year,
    g: p.g,
    cover: p.cover,
  }));

  return (
    <section className="section" id="projets">
      <h2 className="h2">{t("title")}</h2>
      <p className="sub">{t("subtitle")}</p>
      <ProjectsGallery
        items={items}
        placeholder={t("shotPlaceholder")}
        labels={{
          all: t("filterAll"),
          tech: t("filterTech"),
          year: t("filterYear"),
          empty: t("empty"),
        }}
      />
    </section>
  );
}