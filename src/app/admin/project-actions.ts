"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase-server";

type State = { error?: string } | null;

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const opt = (f: FormData, k: string) => text(f, k) || null;

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const isUrl = (s: string | null) => s === null || /^https?:\/\//i.test(s);

export async function saveProject(_prev: State, formData: FormData): Promise<State> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = text(formData, "id");
  const title_fr = text(formData, "title_fr");
  const title_en = text(formData, "title_en");
  if (!title_fr || !title_en) {
    return { error: "Les titres français et anglais sont obligatoires." };
  }

  const slug = slugify(text(formData, "slug") || title_fr);
  if (!slug) return { error: "Le slug (adresse du projet) est invalide." };

  const yearRaw = text(formData, "year");
  const year = yearRaw ? Number(yearRaw) : null;
  if (year !== null && !Number.isInteger(year)) {
    return { error: "L’année doit être un nombre entier." };
  }

  const sortRaw = text(formData, "sort_order");
  const sort_order = sortRaw ? Number(sortRaw) : 0;
  if (!Number.isInteger(sort_order)) {
    return { error: "L’ordre doit être un nombre entier." };
  }

  const demo_url = opt(formData, "demo_url");
  const code_url = opt(formData, "code_url");
  if (!isUrl(demo_url) || !isUrl(code_url)) {
    return { error: "Les liens doivent commencer par http:// ou https://." };
  }

  const color = (k: string, fallback: string) => {
    const v = text(formData, k);
    return /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
  };

  const row = {
    slug,
    title_fr,
    title_en,
    role_fr: opt(formData, "role_fr"),
    role_en: opt(formData, "role_en"),
    problem_fr: opt(formData, "problem_fr"),
    problem_en: opt(formData, "problem_en"),
    solution_fr: opt(formData, "solution_fr"),
    solution_en: opt(formData, "solution_en"),
    year,
    demo_url,
    code_url,
    color1: color("color1", "#3B2A66"),
    color2: color("color2", "#120B1F"),
    sort_order,
    published: formData.get("published") === "on",
  };

  let projectId = id;

  if (id) {
    const { error } = await supabase.from("projects").update(row).eq("id", id);
    if (error) {
      return {
        error: error.code === "23505" ? "Ce slug existe déjà." : error.message,
      };
    }
  } else {
    const { data, error } = await supabase
      .from("projects")
      .insert(row)
      .select("id")
      .single();
    if (error || !data) {
      return {
        error:
          error?.code === "23505"
            ? "Ce slug existe déjà."
            : (error?.message ?? "Création impossible."),
      };
    }
    projectId = data.id;
  }

  // Technologies : "React, Node.js" -> liens dans la base
  const names = [
    ...new Set(
      text(formData, "technologies")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];

  const { error: delError } = await supabase
    .from("project_technologies")
    .delete()
    .eq("project_id", projectId);
  if (delError) return { error: delError.message };

  if (names.length > 0) {
    const { data: techs, error: techError } = await supabase
      .from("technologies")
      .upsert(
        names.map((name) => ({ name })),
        { onConflict: "name" },
      )
      .select("id");
    if (techError || !techs) {
      return { error: techError?.message ?? "Technologies : erreur." };
    }

    const { error: linkError } = await supabase
      .from("project_technologies")
      .insert(techs.map((t) => ({ project_id: projectId, technology_id: t.id })));
    if (linkError) return { error: linkError.message };
  }

  updateTag("projects"); // le site public se met à jour tout de suite
  redirect("/admin");
}

export async function deleteProject(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = text(formData, "id");
  if (id) {
    await supabase.from("projects").delete().eq("id", id);
    updateTag("projects");
  }
  redirect("/admin");
}