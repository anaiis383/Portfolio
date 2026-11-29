import { getLocale, getTranslations } from "next-intl/server";
import { projects, type Locale } from "@/data/projects";
import ProjectTile from "./ProjectTile";

export default async function ProjectsSection() {
  const t = await getTranslations("projects");
  const locale = (await getLocale()) as Locale;

  return (
    <section className="section" id="projets">
      <h2 className="h2">{t("title")}</h2>
      <p className="sub">{t("subtitle")}</p>
      <div className="bento">
        {projects.map((p) => (
          <ProjectTile
            key={p.slug}
            slug={p.slug}
            title={p.title[locale]}
            tech={p.tech}
            g={p.g}
            placeholder={t("shotPlaceholder")}
          />
        ))}
      </div>
    </section>
  );
}