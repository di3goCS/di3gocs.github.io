export type Experience = {
  company: string;
  role: string;
  period: string;
  summary?: string;
  highlights?: string[];
  techs?: string[];
};

export const experiences: Experience[] = [
  {
    company: "Embraer",
    role: "Engenheiro de Software",
    period: "Nov 2025 – Atual",
    summary: "Atuação no desenvolvimento de soluções backend escaláveis e sistemas corporativos, participando da definição técnica e decisões de arquitetura de projetos.",
    techs: ["Java", "Python", "PostgreSQL", "AWS", "GCP", "React", "Cloud", "Microsserviços", "Arquitetura"],
  },
  {
    company: "Tempest Security Intelligence",
    role: "Associate Software Engineer",
    period: "Fev 2023 – Nov 2025",
    summary: "Desenvolvimento e evolução de sistemas para automação de processos internos e produtos de segurança da informação em arquitetura de microsserviços.",
    highlights: [
      "Construção de soluções escaláveis para processamento e monitoramento de grandes volumes de dados.",
      "Atuação diária com TDD, Pair Programming e definição técnica de atividades junto a stakeholders.",
    ],
    techs: ["Go", "Python", "PostgreSQL", "Docker", "AWS", "React"],
  },
  {
    company: "Tempest Security Intelligence",
    role: "Estagiário de Engenharia de Software",
    period: "Fev 2022 – Jan 2023",
    summary: "Apoio no desenvolvimento e manutenção de sistemas internos e aplicações web junto ao time de engenharia.",
    techs: ["Go", "React"],
  },
];
