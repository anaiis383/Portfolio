"use client";

import { deleteMessage } from "@/app/admin/message-actions";

export default function DeleteMessageButton({ id }: { id: string }) {
  return (
    <form
      action={deleteMessage}
      onSubmit={(e) => {
        if (!confirm("Supprimer ce message ? Cette action est définitive.")) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="btn o s">Supprimer</button>
    </form>
  );
}