"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase-server";

type Result = { error?: string };
type Client = Awaited<ReturnType<typeof createClient>>;

const PREFIX = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/project-images/`;
const pathOf = (url: string) =>
  url.startsWith(PREFIX) ? url.slice(PREFIX.length) : null;

async function admin(): Promise<Client | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ? supabase : null;
}

async function removeFile(supabase: Client, url: string | null) {
  const path = url ? pathOf(url) : null;
  if (path) await supabase.storage.from("project-images").remove([path]);
}

const EXPIRED = { error: "Session expirée : reconnecte-toi." };

export async function setCover(projectId: string, url: string): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return EXPIRED;
  if (!pathOf(url)) return { error: "Adresse d’image invalide." };

  const { data: old } = await supabase
    .from("projects")
    .select("cover_image")
    .eq("id", projectId)
    .maybeSingle();

  const { error } = await supabase
    .from("projects")
    .update({ cover_image: url })
    .eq("id", projectId);
  if (error) return { error: error.message };

  await removeFile(supabase, old?.cover_image ?? null);
  updateTag("projects");
  return {};
}

export async function removeCover(projectId: string): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return EXPIRED;

  const { data: old } = await supabase
    .from("projects")
    .select("cover_image")
    .eq("id", projectId)
    .maybeSingle();

  const { error } = await supabase
    .from("projects")
    .update({ cover_image: null })
    .eq("id", projectId);
  if (error) return { error: error.message };

  await removeFile(supabase, old?.cover_image ?? null);
  updateTag("projects");
  return {};
}

export async function addImage(
  projectId: string,
  url: string,
  captionFr: string,
  captionEn: string,
): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return EXPIRED;
  if (!pathOf(url)) return { error: "Adresse d’image invalide." };

  const { data: last } = await supabase
    .from("project_images")
    .select("sort_order")
    .eq("project_id", projectId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("project_images").insert({
    project_id: projectId,
    url,
    caption_fr: captionFr.trim() || null,
    caption_en: captionEn.trim() || null,
    sort_order: (last?.sort_order ?? 0) + 1,
  });
  if (error) return { error: error.message };

  updateTag("projects");
  return {};
}

export async function removeImage(imageId: string): Promise<Result> {
  const supabase = await admin();
  if (!supabase) return EXPIRED;

  const { data: row } = await supabase
    .from("project_images")
    .select("url")
    .eq("id", imageId)
    .maybeSingle();

  const { error } = await supabase.from("project_images").delete().eq("id", imageId);
  if (error) return { error: error.message };

  await removeFile(supabase, row?.url ?? null);
  updateTag("projects");
  return {};
}