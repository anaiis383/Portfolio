"use client";

import { deleteProject } from "@/app/admin/project-actions";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deleteProject}
      onSubmit={(e) => {
        if (!confirm(`Supprimer « ${title} » ? Cette action est définitive.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="btn o s">Supprimer</button>
    </form>
  );
}