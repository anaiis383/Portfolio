import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { site } from "@/data/site";

export default async function Hero() {
  const t = await getTranslations("hero");

  return (
    <div className="hero" id="top">
      <div>
        <p className="hi">{t("hi")}</p>
        <p className="name">{site.name}</p>
        <h1 className="title-grad">{t("title")}</h1>
        <p className="lead">{t("subtitle")}</p>
        <div className="av">
          <i className="dot" />
          <span>{t("availability")}</span>
        </div>

        <div className="soc">
          <a href={site.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg>
          </a>
          <a href={site.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.82-2 3.75-2 4 0 4.74 2.64 4.74 6.07V21h-4v-5.1c0-1.2 0-2.78-1.7-2.78s-1.96 1.3-1.96 2.69V21h-4z" /></svg>
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.6 7 4 8.2l8 5.6 8-5.6L19.4 7z" /></svg>
          </a>
        </div>

        <div className="cta">
          <Link className="btn" href="/contact">{t("hire")}</Link>
          <a className="btn o" href={site.cv}>{t("cv")}</a>
        </div>
      </div>

      <div className="stage">
        <div className="ring"><i /></div>
        <div className="ring b"><i /></div>
        <div className="disc">
          {site.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="portrait"
              src={site.photo}
              alt={site.name}
              width={900}
              height={900}
              fetchPriority="high"
            />
          ) : (
            <>
              <span className="ph mono">{t("photoPlaceholder")}</span>
              <svg viewBox="0 0 200 220" aria-hidden="true">
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" style={{ stopColor: "var(--sil1)" }} />
                    <stop offset="1" style={{ stopColor: "var(--sil2)" }} />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="82" r="42" fill="url(#g)" opacity=".9" />
                <path d="M12 220c4-50 40-78 88-78s84 28 88 78z" fill="url(#g)" opacity=".75" />
              </svg>
            </>
          )}
        </div>
        <span className="chip mono c1">full-stack</span>
        <span className="chip mono c2">master ISI</span>
      </div>
    </div>
  );
}