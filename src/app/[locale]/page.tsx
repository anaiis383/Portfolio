import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import ProjectsSection from "@/components/projects/ProjectsSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/fr" },
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Stats />
      <ProjectsSection />
    </>
  );
}