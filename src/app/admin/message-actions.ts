"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

async function admin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return supabase;
}

export async function toggleRead(formData: FormData) {
  const supabase = await admin();
  const id = String(formData.get("id") ?? "");
  const wasRead = formData.get("read") === "true";
  if (id) await supabase.from("messages").update({ read: !wasRead }).eq("id", id);
  redirect("/admin/messages");
}

export async function deleteMessage(formData: FormData) {
  const supabase = await admin();
  const id = String(formData.get("id") ?? "");
  if (id) await supabase.from("messages").delete().eq("id", id);
  redirect("/admin/messages");
}