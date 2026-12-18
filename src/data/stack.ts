export type StackGroup = {
  title: string;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    title: "Backend & Cloud",
    items: ["Java", "Go", "Python", "Node.js", "PostgreSQL", "Docker", "GCP", "AWS", "C"],
  },
  {
    title: "Ensino & Pesquisa",
    items: ["Python", "Scratch", "LaTeX"],
  },
  {
    title: "Web",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS"],
  },
];
