import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase-server";
import DeleteButton from "@/components/admin/DeleteButton";
import { logout } from "./actions";

async function Dashboard() {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/admin/login");

  const { data: projects } = await supabase
    .from("projects")
    .select("id,slug,title_fr,year,published,sort_order")
    .order("sort_order");
  const { count: unread } = await supabase
    .from("messages")
    .select("*", { count: "exact", head: true })
    .eq("read", false);
  return (
    <>
      <div className="admin-head">
        <h1 className="title-grad" style={{ margin: 0 }}>Tableau de bord</h1>
        <form action={logout}>
          <button type="submit" className="btn o s">Se déconnecter</button>
        </form>
      </div>
      <p>Connectée en tant que <strong>{String(data.claims.email ?? "")}</strong></p>
            <p>
        <Link href="/admin/messages" className="btn o s">
          Messages{unread ? ` (${unread} nouveau${unread > 1 ? "x" : ""})` : ""}
        </Link>
      </p>

      <div className="admin-head">
        <h2 className="h2" style={{ margin: 0 }}>Projets</h2>
        <Link href="/admin/projects/new" className="btn s">+ Nouveau projet</Link>
      </div>

      <div className="admin-card" style={{ marginTop: "1rem" }}>
        {!projects || projects.length === 0 ? (
          <p style={{ margin: 0 }}>Aucun projet pour l’instant.</p>
        ) : (
          <ul className="rows">
            {projects.map((p) => (
              <li key={p.id} className="row">
                <div>
                  <strong>{p.title_fr}</strong>{" "}
                  <span className={p.published ? "badge on" : "badge"}>
                    {p.published ? "publié" : "brouillon"}
                  </span>
                  <br />
                  <small className="mono">
                    {p.year ?? "—"} · ordre {p.sort_order} · {p.slug}
                  </small>
                </div>
                <div className="row-actions">
                  {p.published && (
                    <a className="btn o s" href={`/fr/projects/${p.slug}`} target="_blank" rel="noopener noreferrer">Voir</a>
                  )}
                  <Link className="btn o s" href={`/admin/projects/${p.id}`}>Modifier</Link>
                  <DeleteButton id={p.id} title={p.title_fr} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default function AdminPage() {
  return (
    <main className="admin-wrap wide">
      <Suspense fallback={<p>Chargement…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}