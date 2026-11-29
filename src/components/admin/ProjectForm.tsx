"use client";

import Link from "next/link";
import { startTransition, useActionState } from "react";
import { saveProject } from "@/app/admin/project-actions";

export type ProjectFormData = {
  id?: string;
  slug: string;
  title_fr: string;
  title_en: string;
  role_fr: string;
  role_en: string;
  year: string;
  problem_fr: string;
  problem_en: string;
  solution_fr: string;
  solution_en: string;
  demo_url: string;
  code_url: string;
  color1: string;
  color2: string;
  sort_order: string;
  published: boolean;
  technologies: string;
};

type FieldProps = {
  label: string;
  name: keyof ProjectFormData;
  value: string;
  type?: string;
  rows?: number;
  required?: boolean;
  hint?: string;
};

function Field({ label, name, value, type = "text", rows, required, hint }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {rows ? (
        <textarea id={name} name={name} rows={rows} defaultValue={value} required={required} />
      ) : (
        <input id={name} name={name} type={type} defaultValue={value} required={required} />
      )}
      {hint && <small className="hint">{hint}</small>}
    </div>
  );
}

export default function ProjectForm({ project }: { project: ProjectFormData }) {
  const [state, action, pending] = useActionState(saveProject, null);

  return (
    <form
      className="admin-card"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      {project.id && <input type="hidden" name="id" value={project.id} />}

      <div className="form-grid">
        <Field label="Titre (français)" name="title_fr" value={project.title_fr} required />
        <Field label="Titre (anglais)" name="title_en" value={project.title_en} required />
        <Field label="Rôle (français)" name="role_fr" value={project.role_fr} />
        <Field label="Rôle (anglais)" name="role_en" value={project.role_en} />
        <Field label="Année" name="year" value={project.year} type="number" />
        <Field label="Ordre d’affichage" name="sort_order" value={project.sort_order} type="number" hint="Le plus petit s’affiche en premier." />
      </div>

      <Field label="Technologies" name="technologies" value={project.technologies} hint="Séparées par des virgules : React, Node.js, PostgreSQL" />
      <Field label="Adresse du projet (slug)" name="slug" value={project.slug} hint="Laisse vide pour la créer à partir du titre français." />

      <Field label="Le problème (français)" name="problem_fr" value={project.problem_fr} rows={4} />
      <Field label="Le problème (anglais)" name="problem_en" value={project.problem_en} rows={4} />
      <Field label="La solution (français)" name="solution_fr" value={project.solution_fr} rows={4} />
      <Field label="La solution (anglais)" name="solution_en" value={project.solution_en} rows={4} />

      <div className="form-grid">
        <Field label="Lien de la démo" name="demo_url" value={project.demo_url} type="url" />
        <Field label="Lien du code" name="code_url" value={project.code_url} type="url" />
        <Field label="Couleur 1 de la tuile" name="color1" value={project.color1} type="color" />
        <Field label="Couleur 2 de la tuile" name="color2" value={project.color2} type="color" />
      </div>

      <label className="check">
        <input type="checkbox" name="published" defaultChecked={project.published} />
        Publié (visible sur le site)
      </label>

      {state?.error && <p className="form-error" role="alert">{state.error}</p>}

      <div className="form-actions">
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
        <Link href="/admin" className="btn o">Annuler</Link>
      </div>
    </form>
  );
}