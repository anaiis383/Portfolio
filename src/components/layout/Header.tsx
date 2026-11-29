import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LocaleToggle from "@/components/ui/LocaleToggle";

export default async function Header() {
  const t = await getTranslations();

  return (
    <header className="site-header">
      <Link href="/" className="logo mono">AF.</Link>
      <nav className="nav">
        <Link href="/">{t("nav.home")}</Link>
        <Link href="/#projets">{t("nav.projects")}</Link>
        <Link href="/#contact">{t("nav.contact")}</Link>
        <LocaleToggle />
        <ThemeToggle />
        <Link href="/#contact" className="btn s">{t("hero.hire")}</Link>
      </nav>
    </header>
  );
}