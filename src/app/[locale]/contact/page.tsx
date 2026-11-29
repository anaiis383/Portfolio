import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactForm from "@/components/ui/ContactForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <section className="section">
      <h1 className="title-grad">{t("title")}</h1>
      <p className="sub">{t("subtitle")}</p>
      <div style={{ maxWidth: "36rem" }}>
        <ContactForm
          locale={locale}
          labels={{
            name: t("name"),
            email: t("email"),
            message: t("message"),
            send: t("send"),
            sending: t("sending"),
            success: t("success"),
          }}
        />
      </div>
    </section>
  );
}