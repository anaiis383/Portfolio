import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getProject, getProjects, type Locale } from "@/lib/projects";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateStaticParams() {
  const projects = await getProjects();
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  const l = locale as Locale;
  return {
    title: p.title[l],
    description: p.problem[l] || undefined,
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: { fr: `/fr/projects/${slug}`, en: `/en/projects/${slug}` },
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;

  const p = await getProject(slug);
  if (!p) notFound();

  const t = await getTranslations("project");

  return (
    <article className="detail">
      <Link href="/#projets" className="back">
        {t("back")}
      </Link>
      <h1 className="title-grad">{p.title[l]}</h1>

      <div className="meta">
        <p>
          <span className="mono">{t("role")}</span>
          <br />
          {p.role[l]}
        </p>
        {p.year && (
          <p>
            <span className="mono">{t("year")}</span>
            <br />
            {p.year}
          </p>
        )}
      </div>

      <h2 className="mini mono">{t("tech")}</h2>
      <ul className="tags">
        {p.tech.map((x) => (
          <li key={x} className="tag mono">
            {x}
          </li>
        ))}
      </ul>

      <div className="detail-shot">
        {p.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover} alt={p.title[l]} className="detail-img" />
        ) : (
          <div
            className="shot"
            style={{ ["--g1" as string]: p.g[0], ["--g2" as string]: p.g[1] }}
          />
        )}
      </div>

      <section className="block">
        <h2>{t("problem")}</h2>
        <p>{p.problem[l]}</p>
      </section>
      <section className="block">
        <h2>{t("solution")}</h2>
        <p>{p.solution[l]}</p>
      </section>
      <section className="block">
        <h2>{t("schema")}</h2>
        <p>{t("schemaSoon")}</p>
      </section>
      <section className="block">
        <h2>{t("screens")}</h2>
        {p.images.length === 0 ? (
          <p>{t("screensSoon")}</p>
        ) : (
          <div className="gallery">
            {p.images.map((im) => (
              <figure key={im.url} className="figure">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.url} alt={im.caption[l] || p.title[l]} loading="lazy" />
                {im.caption[l] && (
                  <figcaption className="mono">{im.caption[l]}</figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </section>

      <div className="cta">
        {p.demo && (
          <a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer">
            {t("demo")}
          </a>
        )}
        {p.code && (
          <a className="btn o" href={p.code} target="_blank" rel="noopener noreferrer">
            {t("code")}
          </a>
        )}
      </div>
    </article>
  );
}