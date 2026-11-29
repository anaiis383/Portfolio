"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import {
  addImage,
  removeCover,
  removeImage,
  setCover,
} from "@/app/admin/image-actions";

type Img = {
  id: string;
  url: string;
  caption_fr: string | null;
  caption_en: string | null;
};

const OK_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024;

// Réduit l'image à 1600 px de large max et la convertit en WebP (si possible)
async function prepare(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / bmp.width);
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((r) =>
      canvas.toBlob(r, "image/webp", 0.85),
    );
    return blob && blob.type === "image/webp" ? blob : file;
  } catch {
    return file;
  }
}

async function upload(file: File, projectId: string): Promise<string> {
  if (!OK_TYPES.includes(file.type)) {
    throw new Error("Format accepté : JPG, PNG ou WebP.");
  }
  if (file.size > MAX_BYTES) throw new Error("Image trop lourde (10 Mo maximum).");

  const blob = await prepare(file);
  const ext =
    blob.type === "image/webp" ? "webp" : file.type === "image/png" ? "png" : "jpg";
  const path = `${projectId}/${crypto.randomUUID()}.${ext}`;

  const supabase = createClient();
  const { error } = await supabase.storage
    .from("project-images")
    .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
  if (error) throw new Error(error.message);

  return supabase.storage.from("project-images").getPublicUrl(path).data.publicUrl;
}

export default function ImageManager({
  projectId,
  cover,
  images,
}: {
  projectId: string;
  cover: string | null;
  images: Img[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);
  const capFr = useRef<HTMLInputElement>(null);
  const capEn = useRef<HTMLInputElement>(null);

  async function run(task: () => Promise<{ error?: string }>) {
    setBusy(true);
    setMsg(null);
    try {
      const result = await task();
      if (result.error) setMsg(result.error);
      else router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Erreur inconnue.");
    } finally {
      setBusy(false);
    }
  }

  const onCover = () => {
    const file = coverInput.current?.files?.[0];
    if (!file) return;
    run(async () => {
      const url = await upload(file, projectId);
      const result = await setCover(projectId, url);
      if (coverInput.current) coverInput.current.value = "";
      return result;
    });
  };

  const onAdd = () => {
    const file = galleryInput.current?.files?.[0];
    if (!file) return;
    run(async () => {
      const url = await upload(file, projectId);
      const result = await addImage(
        projectId,
        url,
        capFr.current?.value ?? "",
        capEn.current?.value ?? "",
      );
      if (galleryInput.current) galleryInput.current.value = "";
      if (capFr.current) capFr.current.value = "";
      if (capEn.current) capEn.current.value = "";
      return result;
    });
  };

  return (
    <section className="admin-card" style={{ marginTop: "1.5rem" }}>
      <h2 className="h2" style={{ fontSize: "1.3rem" }}>Images</h2>

      <h3 className="mini mono">Couverture (tuile et haut de la page)</h3>
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} alt="Couverture actuelle" className="thumb big" />
      ) : (
        <p className="hint">Aucune couverture pour l’instant.</p>
      )}
      <div className="img-actions">
        <input ref={coverInput} type="file" accept="image/jpeg,image/png,image/webp" onChange={onCover} disabled={busy} aria-label="Choisir la couverture" />
        {cover && (
          <button type="button" className="btn o s" disabled={busy} onClick={() => run(() => removeCover(projectId))}>
            Retirer la couverture
          </button>
        )}
      </div>

      <h3 className="mini mono" style={{ marginTop: "2rem" }}>Captures d’écran (galerie)</h3>
      {images.length === 0 ? (
        <p className="hint">Aucune capture pour l’instant.</p>
      ) : (
        <ul className="rows">
          {images.map((im) => (
            <li key={im.id} className="row">
              <div className="img-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.url} alt="" className="thumb" />
                <small className="mono">
                  FR : {im.caption_fr || "—"}<br />EN : {im.caption_en || "—"}
                </small>
              </div>
              <button type="button" className="btn o s" disabled={busy} onClick={() => run(() => removeImage(im.id))}>
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="form-grid" style={{ marginTop: "1rem" }}>
        <div className="field">
          <label htmlFor="capFr">Légende (français, facultative)</label>
          <input id="capFr" ref={capFr} type="text" />
        </div>
        <div className="field">
          <label htmlFor="capEn">Légende (anglais, facultative)</label>
          <input id="capEn" ref={capEn} type="text" />
        </div>
      </div>
      <div className="img-actions">
        <input ref={galleryInput} type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} aria-label="Choisir une capture" />
        <button type="button" className="btn s" disabled={busy} onClick={onAdd}>
          {busy ? "Envoi…" : "Ajouter à la galerie"}
        </button>
      </div>

      {msg && <p className="form-error" role="alert">{msg}</p>}
    </section>
  );
}