import { getTranslations } from "next-intl/server";

export default async function Stats() {
  const t = await getTranslations("stats");

  return (
    <div className="stats">
      <div><b>2026</b><span>{t("degree")}</span></div>
      <div><b>6+</b><span>{t("projects")}</span></div>
      <div><b>FR · EN</b><span>{t("languages")}</span></div>
    </div>
  );
}