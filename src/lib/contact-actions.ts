"use server";

import { getTranslations } from "next-intl/server";
import { supabase } from "./supabase";

type State = { ok?: boolean; error?: string } | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(_prev: State, formData: FormData): Promise<State> {
  const locale = String(formData.get("locale")) === "en" ? "en" : "fr";
  const t = await getTranslations({ locale, namespace: "contact" });

  // Champ piège : invisible pour une personne, rempli seulement par les robots
  if (String(formData.get("company_url") ?? "")) {
    console.warn("Message ignoré : champ piège rempli.");
    return { ok: true };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) return { error: t("errRequired") };
  if (!EMAIL.test(email)) return { error: t("errEmail") };
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return { error: t("errLength") };
  }

  const { error } = await supabase.from("messages").insert({ name, email, message });
  if (error) {
    console.error("Erreur d'enregistrement du message :", error.message);
    return { error: t("errServer") };
  }

  return { ok: true };
}