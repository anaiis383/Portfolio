import { getTranslations, setRequestLocale } from "next-intl/server";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LocaleToggle from "@/components/ui/LocaleToggle";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("hero");

  return (
    <main className="wrap" style={{ padding: "4rem 1.5rem" }}>
      <p className="mono" style={{ color: "var(--mute)" }}>{t("hi")}</p>
      <h1 className="title-grad">{t("title")}</h1>
      <p style={{ color: "var(--lav2)", fontWeight: 400 }}>{t("subtitle")}</p>
      <p>{t("availability")}</p>
      <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <a className="btn" href="#">{t("hire")}</a>
        <a className="btn o" href="#">{t("cv")}</a>
        <LocaleToggle />
        <ThemeToggle />
      </div>
    </main>
  );
}