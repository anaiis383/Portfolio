import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase-server";
import DeleteMessageButton from "@/components/admin/DeleteMessageButton";
import { toggleRead } from "../message-actions";

async function List() {
  await connection();

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) redirect("/admin/login");

  const { data: messages } = await supabase
    .from("messages")
    .select("id,name,email,message,created_at,read")
    .order("created_at", { ascending: false });

  return (
    <>
      <h1 className="title-grad">Messages</h1>
      <div className="admin-card">
        {!messages || messages.length === 0 ? (
          <p style={{ margin: 0 }}>Aucun message pour l’instant.</p>
        ) : (
          <ul className="rows">
            {messages.map((m) => (
              <li key={m.id} className="row msg">
                <div style={{ flex: 1, minWidth: "14rem" }}>
                  <strong>{m.name}</strong>{" "}
                  <span className={m.read ? "badge" : "badge on"}>
                    {m.read ? "lu" : "nouveau"}
                  </span>
                  <br />
                  <a className="mono" href={`mailto:${m.email}`}>{m.email}</a>
                  <small className="mono" style={{ display: "block", color: "var(--mute)" }}>
                    {new Date(m.created_at).toLocaleString("fr-FR")}
                  </small>
                  <p className="msg-text">{m.message}</p>
                </div>
                <div className="row-actions">
                  <form action={toggleRead}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="read" value={String(m.read)} />
                    <button type="submit" className="btn o s">
                      {m.read ? "Marquer non lu" : "Marquer lu"}
                    </button>
                  </form>
                  <DeleteMessageButton id={m.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default function MessagesPage() {
  return (
    <main className="admin-wrap wide">
      <Link href="/admin" className="back">← Retour</Link>
      <Suspense fallback={<p>Chargement…</p>}>
        <List />
      </Suspense>
    </main>
  );
}