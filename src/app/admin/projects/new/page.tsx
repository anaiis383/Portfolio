import Link from "next/link";
import ProjectForm, { type ProjectFormData } from "@/components/admin/ProjectForm";

const empty: ProjectFormData = {
  slug: "",
  title_fr: "",
  title_en: "",
  role_fr: "",
  role_en: "",
  year: String(new Date().getFullYear()),
  problem_fr: "",
  problem_en: "",
  solution_fr: "",
  solution_en: "",
  demo_url: "",
  code_url: "",
  color1: "#3B2A66",
  color2: "#120B1F",
  sort_order: "0",
  published: false,
  technologies: "",
};

export default function NewProjectPage() {
  return (
    <main className="admin-wrap wide">
      <Link href="/admin" className="back">← Retour</Link>
      <h1 className="title-grad">Nouveau projet</h1>
      <ProjectForm project={empty} />
    </main>
  );
}