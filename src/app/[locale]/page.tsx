import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import ProjectsSection from "@/components/projects/ProjectsSection";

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