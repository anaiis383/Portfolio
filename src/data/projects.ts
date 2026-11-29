export type Locale = "fr" | "en";
type L = Record<Locale, string>;

export type Project = {
  slug: string;
  title: L;
  tech: string[];
  year: number;
  role: L;
  problem: L;
  solution: L;
  g: [string, string]; // couleurs du dégradé de la tuile
  demo?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    slug: "boutique-en-ligne",
    title: { fr: "Boutique en ligne", en: "Online store" },
    tech: ["React", "Node.js", "PostgreSQL"],
    year: 2026,
    role: { fr: "Développeuse full-stack", en: "Full-stack developer" },
    problem: {
      fr: "Texte provisoire : le problème que ce projet cherchait à résoudre.",
      en: "Placeholder: the problem this project aimed to solve.",
    },
    solution: {
      fr: "Texte provisoire : la solution que j’ai conçue et réalisée.",
      en: "Placeholder: the solution I designed and built.",
    },
    g: ["#3B2A66", "#120B1F"],
  },
  {
    slug: "gestionnaire-de-taches",
    title: { fr: "Gestionnaire de tâches", en: "Task manager" },
    tech: ["Next.js", "Supabase"],
    year: 2026,
    role: { fr: "Développeuse full-stack", en: "Full-stack developer" },
    problem: {
      fr: "Texte provisoire : le problème que ce projet cherchait à résoudre.",
      en: "Placeholder: the problem this project aimed to solve.",
    },
    solution: {
      fr: "Texte provisoire : la solution que j’ai conçue et réalisée.",
      en: "Placeholder: the solution I designed and built.",
    },
    g: ["#2A1F4A", "#1A1226"],
  },
  {
    slug: "api-de-reservation",
    title: { fr: "API de réservation", en: "Booking API" },
    tech: ["Node.js", "API REST"],
    year: 2025,
    role: { fr: "Développeuse back-end", en: "Back-end developer" },
    problem: {
      fr: "Texte provisoire : le problème que ce projet cherchait à résoudre.",
      en: "Placeholder: the problem this project aimed to solve.",
    },
    solution: {
      fr: "Texte provisoire : la solution que j’ai conçue et réalisée.",
      en: "Placeholder: the solution I designed and built.",
    },
    g: ["#4A3A70", "#17101F"],
  },
  {
    slug: "tableau-de-bord-analytique",
    title: { fr: "Tableau de bord analytique", en: "Analytics dashboard" },
    tech: ["React", "SQL"],
    year: 2025,
    role: { fr: "Développeuse full-stack", en: "Full-stack developer" },
    problem: {
      fr: "Texte provisoire : le problème que ce projet cherchait à résoudre.",
      en: "Placeholder: the problem this project aimed to solve.",
    },
    solution: {
      fr: "Texte provisoire : la solution que j’ai conçue et réalisée.",
      en: "Placeholder: the solution I designed and built.",
    },
    g: ["#32245A", "#241730"],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);