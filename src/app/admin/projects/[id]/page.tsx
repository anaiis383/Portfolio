import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase-server";
import ProjectForm, { type ProjectFormData } from "@/components/admin/ProjectForm";
import ImageManager from "@/components/admin/ImageManager";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) redirect("/admin/login");

  const { data } = await supabase
    .from("projects")
    .select("*, project_technologies(technologies(name)), project_images(id,url,caption_fr,caption_en,sort_order)")    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();

  const techs = (data.project_technologies ?? [])
    .map((x: { technologies: { name: string } | null }) => x.technologies?.name)
    .filter(Boolean)
    .join(", ");
  const images = [...(data.project_images ?? [])].sort(
    (a: { sort_order: number | null }, b: { sort_order: number | null }) =>
      (a.sort_order ?? 0) - (b.sort_order ?? 0),
  );
  const project: ProjectFormData = {
    id: data.id,
    slug: data.slug ?? "",
    title_fr: data.title_fr ?? "",
    title_en: data.title_en ?? "",
    role_fr: data.role_fr ?? "",
    role_en: data.role_en ?? "",
    year: data.year ? String(data.year) : "",
    problem_fr: data.problem_fr ?? "",
    problem_en: data.problem_en ?? "",
    solution_fr: data.solution_fr ?? "",
    solution_en: data.solution_en ?? "",
    demo_url: data.demo_url ?? "",
    code_url: data.code_url ?? "",
    color1: data.color1 ?? "#3B2A66",
    color2: data.color2 ?? "#120B1F",
    sort_order: String(data.sort_order ?? 0),
    published: Boolean(data.published),
    technologies: techs,
  };

  return (
    <>
      <h1 className="title-grad">Modifier le projet</h1>
      <ProjectForm project={project} />
      <ImageManager projectId={data.id} cover={data.cover_image ?? null} images={images} />
    </>
  );
}

export default function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="admin-wrap wide">
      <Link href="/admin" className="back">← Retour</Link>
      <Suspense fallback={<p>Chargement…</p>}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}