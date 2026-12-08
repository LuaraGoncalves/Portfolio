import type { PortfolioProject } from "@/lib/content/portfolio";

export type ProjectFilter = "all" | "backend" | "frontend" | "fullstack" | "database" | "api" | "devops";

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "backend", label: "Back-End" },
  { id: "frontend", label: "Front-End" },
  { id: "fullstack", label: "Full Stack" },
  { id: "api", label: "APIs" },
  { id: "database", label: "Banco de dados" },
  { id: "devops", label: "DevOps" }
];

const filterTerms: Record<Exclude<ProjectFilter, "all" | "fullstack">, string[]> = {
  backend: ["back", "c#", ".net", "asp.net", "java", "spring", "python", "node", "api", "rest", "express", "nest"],
  frontend: ["front", "react", "next", "vue", "angular", "typescript", "javascript", "html", "css", "tailwind"],
  database: ["sql", "postgres", "mysql", "mongo", "redis", "sqlite", "entity framework", "prisma", "banco"],
  api: ["api", "rest", "graphql", "swagger", "grpc"],
  devops: ["docker", "kubernetes", "ci/cd", "github actions", "azure", "aws", "nginx", "linux"]
};

function hasTerm(project: PortfolioProject, terms: string[]) {
  return project.techs.some((tech) => terms.some((term) => tech.toLowerCase().includes(term)));
}

export function matchesProjectFilter(project: PortfolioProject, filter: ProjectFilter) {
  if (filter === "all") return true;
  if (filter === "fullstack") return hasTerm(project, filterTerms.backend) && hasTerm(project, filterTerms.frontend);
  return hasTerm(project, filterTerms[filter]);
}

/** Every technology used in the projects, most used first, then alphabetical. */
export function collectTechs(projects: PortfolioProject[]) {
  const counts = new Map<string, { label: string; count: number }>();
  for (const project of projects) {
    for (const tech of new Set(project.techs.map((item) => item.trim()).filter(Boolean))) {
      const key = tech.toLowerCase();
      const entry = counts.get(key) ?? { label: tech, count: 0 };
      entry.count += 1;
      counts.set(key, entry);
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "pt-BR"));
}

/** The different status values of the projects (e.g. "Concluído", "Em andamento"). */
export function collectStatuses(projects: PortfolioProject[]) {
  return [...new Set(projects.map((project) => project.status.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export type ProjectQuery = {
  category: ProjectFilter;
  techs: string[];
  status: string | null;
  search: string;
};

export const emptyProjectQuery: ProjectQuery = { category: "all", techs: [], status: null, search: "" };

function normalize(value: string) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Category, status and search narrow the list; every selected technology must be in the project. */
export function filterProjects(projects: PortfolioProject[], query: ProjectQuery) {
  const search = normalize(query.search);
  const selected = query.techs.map((tech) => tech.toLowerCase());
  return projects.filter((project) => {
    if (!matchesProjectFilter(project, query.category)) return false;
    if (query.status && project.status.trim() !== query.status) return false;
    const techs = project.techs.map((tech) => tech.toLowerCase().trim());
    if (!selected.every((tech) => techs.includes(tech))) return false;
    if (!search) return true;
    return normalize([project.title, project.description, ...project.techs].join(" ")).includes(search);
  });
}

export function isQueryActive(query: ProjectQuery) {
  return query.category !== "all" || query.techs.length > 0 || query.status !== null || query.search.trim() !== "";
}
