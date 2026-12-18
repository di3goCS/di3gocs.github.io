export type Project = {
  name: string;
  description: string;
  url?: string;
  technologies: string[];
  badge?: string;
};

export const projects: Project[] = [
  {
    name: "Kd Meu Tema",
    description: "Plataforma web para sugestão e moderação de temas de TCC em colegiados da UEFS.",
    url: "https://kd-meu-tema.netlify.app",
    technologies: ["Node.js", "PostgreSQL"],
  },
  {
    name: "Meu Site / Portfólio",
    description: "Este portfólio, redesenhado em Next.js com foco em tipografia, acessibilidade e exportação estática.",
    url: "https://github.com/di3goCS/di3gocs.github.io",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Covid Municipal",
    description: "Dashboard municipal de acompanhamento dos dados da pandemia, cocriado com Erick.",
    url: "https://github.com/covidmunicipal/covid19-dashboard-irara",
    technologies: ["HTML", "Google Sheets", "Firebase"],
    badge: "Arquivado · 2020-2021",
  },
];
