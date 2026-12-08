import type { PortfolioProject } from "@/lib/portfolio";

export type ProjectFilter = "all" | "backend" | "frontend" | "database";

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "backend", label: "Back-End" },
  { id: "frontend", label: "Front-End" },
  { id: "database", label: "Banco de dados" }
];

const filterTerms: Record<Exclude<ProjectFilter, "all">, string[]> = {
  backend: ["back", "c#", ".net", "asp.net", "java", "spring", "python", "node", "api", "rest"],
  frontend: ["front", "react", "next", "vue", "typescript", "javascript", "html", "css", "tailwind"],
  database: ["sql", "postgres", "mysql", "entity framework", "prisma", "banco"]
};

export function matchesProjectFilter(project: PortfolioProject, filter: ProjectFilter) {
  return filter === "all" || project.techs.some((tech) =>
    filterTerms[filter].some((term) => tech.toLowerCase().includes(term))
  );
}
