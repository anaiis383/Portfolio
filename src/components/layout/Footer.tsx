import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="site-footer" id="contact">
      <div>
        <h2 className="h2" style={{ margin: 0 }}>{t("title")}</h2>
        <p>{site.email}</p>
      </div>
      <Link className="btn" href="/contact">{t("button")}</Link>    </footer>
  );
}