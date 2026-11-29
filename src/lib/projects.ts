import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "./supabase";

export type Locale = "fr" | "en";
type L = Record<Locale, string>;

export type Project = {
  slug: string;
  title: L;
  role: L;
  problem: L;
  solution: L;
  tech: string[];
  year: number | null;
  g: [string, string];
  demo: string | null;
  code: string | null;
  cover: string | null;
  images: { url: string; caption: L }[];
};

type Row = {
  slug: string;
  title_fr: string;
  title_en: string;
  role_fr: string | null;
  role_en: string | null;
  problem_fr: string | null;
  problem_en: string | null;
  solution_fr: string | null;
  solution_en: string | null;
  year: number | null;
  demo_url: string | null;
  code_url: string | null;
  color1: string | null;
  color2: string | null;
  cover_image: string | null;
  project_technologies: { technologies: { name: string } | null }[];
  project_images: {
    url: string;
    caption_fr: string | null;
    caption_en: string | null;
    sort_order: number | null;
  }[];
};

const SELECT =
  "slug,title_fr,title_en,role_fr,role_en,problem_fr,problem_en,solution_fr,solution_en,year,demo_url,code_url,color1,color2,cover_image,project_technologies(technologies(name)),project_images(url,caption_fr,caption_en,sort_order)";

function toProject(r: Row): Project {
  return {
    slug: r.slug,
    title: { fr: r.title_fr, en: r.title_en },
    role: { fr: r.role_fr ?? "", en: r.role_en ?? "" },
    problem: { fr: r.problem_fr ?? "", en: r.problem_en ?? "" },
    solution: { fr: r.solution_fr ?? "", en: r.solution_en ?? "" },
    tech: r.project_technologies.flatMap((x) =>
      x.technologies ? [x.technologies.name] : [],
    ),
    year: r.year,
    g: [r.color1 ?? "#3B2A66", r.color2 ?? "#120B1F"],
    demo: r.demo_url,
    code: r.code_url,
    cover: r.cover_image,
    images: [...r.project_images]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((i) => ({
        url: i.url,
        caption: { fr: i.caption_fr ?? "", en: i.caption_en ?? "" },
      })),
  };
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  const { data, error } = await supabase
    .from("projects")
    .select(SELECT)
    .eq("published", true)
    .order("sort_order");
  if (error) throw new Error(error.message);
  return (data as unknown as Row[]).map(toProject);
}

export async function getProject(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  const { data, error } = await supabase
    .from("projects")
    .select(SELECT)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toProject(data as unknown as Row) : null;
}