"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LocaleToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const next = locale === "fr" ? "en" : "fr";

  return (
    <button
      type="button"
      className="tog"
      onClick={() => router.replace(pathname, { locale: next })}
      aria-label={locale === "fr" ? "Switch to English" : "Passer en français"}
    >
      {locale === "fr" ? "FR / en" : "fr / EN"}
    </button>
  );
}