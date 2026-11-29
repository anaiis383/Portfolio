import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LocaleToggle from "@/components/ui/LocaleToggle";
import MobileMenu from "./MobileMenu";

export default async function Header() {
  const t = await getTranslations();

  const items = [
    { href: "/", label: t("nav.home") },
    { href: "/#projets", label: t("nav.projects") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="site-header">
      <a href="#main" className="skip">{t("nav.skip")}</a>
      <Link href="/" className="logo mono" aria-label={t("nav.home")}>AF.</Link>

      <div className="header-right">
        <nav className="nav" aria-label={t("nav.label")}>
          {items.map((i) => (
            <Link key={i.href} href={i.href}>{i.label}</Link>
          ))}
          <LocaleToggle />
          <ThemeToggle />
          <Link href="/contact" className="btn s">{t("hero.hire")}</Link>
        </nav>
        <MobileMenu
          items={items}
          cta={{ href: "/contact", label: t("hero.hire") }}
          openLabel={t("nav.menu")}
          closeLabel={t("nav.close")}
        />
      </div>
    </header>
  );
}