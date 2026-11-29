import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import { logout } from "./actions";
import { connection } from "next/server";

async function Dashboard() {
      await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/admin/login");

  return (
    <>
      <h1 className="title-grad">Tableau de bord</h1>
      <p>Connectée en tant que <strong>{String(data.claims.email ?? "")}</strong></p>
      <div className="admin-card">
        <p style={{ margin: 0 }}>La gestion des projets arrive à l’étape suivante.</p>
      </div>
      <form action={logout} style={{ marginTop: "1.5rem" }}>
        <button type="submit" className="btn o">Se déconnecter</button>
      </form>
    </>
  );
}

export default function AdminPage() {
  return (
    <main className="admin-wrap">
      <Suspense fallback={<p>Chargement…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}