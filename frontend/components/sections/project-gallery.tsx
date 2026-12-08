"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Code2, ExternalLink, Github, RefreshCw, Search, X } from "lucide-react";

import { profile, type PortfolioProject } from "@/lib/content/portfolio";
import {
  collectStatuses,
  collectTechs,
  emptyProjectQuery,
  filterProjects,
  isQueryActive,
  matchesProjectFilter,
  projectFilters,
  type ProjectQuery
} from "@/lib/projects/project-filters";
import { parseProjectsResponse } from "@/lib/projects/portfolio-project-response";
import { getProjectViewState } from "@/lib/projects/project-view-state";
import { WindowBar } from "@/components/ui/window-bar";
import styles from "@/styles/portfolio.module.css";

function videoEmbedUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed/${url.pathname.slice(1)}`;
    if (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") {
      if (url.pathname === "/watch" && url.searchParams.has("v")) return `https://www.youtube-nocookie.com/embed/${url.searchParams.get("v")}`;
      if (url.pathname.startsWith("/embed/")) return `https://www.youtube-nocookie.com${url.pathname}`;
    }
    if (url.hostname === "vimeo.com") return `https://player.vimeo.com/video/${url.pathname.split("/").filter(Boolean).at(-1)}`;
  } catch { /* External links are shown as links when they are not supported video providers. */ }
  return null;
}

export function ProjectGallery({ initialProjects }: { initialProjects: PortfolioProject[] | null }) {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState<ProjectQuery>(emptyProjectQuery);
  const [loading, setLoading] = useState(false);
  const [waking, setWaking] = useState(false);
  const visibleProjects = useMemo(() => (projects ? filterProjects(projects, query) : []), [projects, query]);
  const state = getProjectViewState(projects, loading);
  const hasProjects = state === "ready" && Boolean(projects?.length);
  const clear = () => setQuery(emptyProjectQuery);

  const fetchProjects = useCallback(async () => {
    const response = await fetch("/api/v1/projects", { cache: "no-store" });
    const result: unknown = await response.json();
    return parseProjectsResponse(response.ok, result);
  }, []);

  async function reloadProjects() {
    setLoading(true);
    try {
      setProjects(await fetchProjects());
    } catch {
      setProjects(null);
    } finally {
      setLoading(false);
    }
  }

  // Free hosting puts the API to sleep when nobody visits. If the first load failed,
  // keep trying for about 90 seconds while it wakes up, then show the retry button.
  useEffect(() => {
    if (initialProjects !== null) return;
    let cancelled = false;
    setWaking(true);
    (async () => {
      for (let attempt = 0; attempt < 18 && !cancelled; attempt += 1) {
        try {
          const parsed = await fetchProjects();
          if (parsed !== null) {
            if (!cancelled) setProjects(parsed);
            break;
          }
        } catch { /* The API is still waking up. */ }
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
      if (!cancelled) setWaking(false);
    })();
    return () => { cancelled = true; };
  }, [initialProjects, fetchProjects]);

  return (
    <section aria-labelledby="portfolio-title" className={`${styles.wrap} ${styles.portfolio}`} data-reveal id="portfolio">
      <WindowBar label="projetos/" tone="ink" />
      <div>
        <h2 className={styles.sectionTitle} id="portfolio-title"><mark>Projetos</mark></h2>
        <div className={styles.portfolioLayout}>
          {hasProjects && projects && (
            <ProjectFilters projects={projects} query={query} resultCount={visibleProjects.length} setQuery={setQuery} />
          )}
          <div aria-live="polite" className={styles.projects}>
            {waking && projects === null ? (
              <div className={styles.projectMessage}><RefreshCw aria-hidden="true" className={styles.spinner} /><p role="status">Acordando o servidor dos projetos… isso pode levar até 1 minuto.</p></div>
            ) : state === "loading" ? (
              <div className={styles.projectMessage}><RefreshCw aria-hidden="true" className={styles.spinner} /><p role="status">Buscando projetos no servidor…</p></div>
            ) : state === "error" ? (
              <div className={styles.projectMessage}>
                <RefreshCw aria-hidden="true" />
                <p role="status">Não consegui buscar os projetos no servidor. Confira se a API e o banco estão ativos.</p>
                <button className={styles.retry} disabled={loading} onClick={reloadProjects} type="button">{loading ? "Buscando…" : "Tentar novamente"}</button>
              </div>
            ) : visibleProjects.length ? (
              visibleProjects.map((project) => <ProjectCard key={project.id || project.title} project={project} />)
            ) : state === "empty" ? (
              <div className={styles.projectMessage}>
                <Code2 aria-hidden="true" />
                <p>Ainda não há projetos publicados. Veja os repositórios reais no GitHub.</p>
                <Link href={profile.githubUrl} rel="noreferrer" target="_blank">Abrir GitHub</Link>
              </div>
            ) : (
              <div className={styles.projectMessage}>
                <Code2 aria-hidden="true" />
                <p>Nenhum projeto com esses filtros. Tente tirar algum filtro para ver mais projetos.</p>
                <button className={styles.retry} onClick={clear} type="button">Limpar filtros</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const visibleTechLimit = 14;

function ProjectFilters({
  projects,
  query,
  resultCount,
  setQuery
}: {
  projects: PortfolioProject[];
  query: ProjectQuery;
  resultCount: number;
  setQuery: (update: (current: ProjectQuery) => ProjectQuery) => void;
}) {
  const [showAllTechs, setShowAllTechs] = useState(false);
  const techs = useMemo(() => collectTechs(projects), [projects]);
  const statuses = useMemo(() => collectStatuses(projects), [projects]);
  const shownTechs = showAllTechs ? techs : techs.slice(0, visibleTechLimit);
  const selected = new Set(query.techs.map((tech) => tech.toLowerCase()));

  function toggleTech(label: string) {
    setQuery((current) => {
      const isOn = current.techs.some((tech) => tech.toLowerCase() === label.toLowerCase());
      return { ...current, techs: isOn ? current.techs.filter((tech) => tech.toLowerCase() !== label.toLowerCase()) : [...current.techs, label] };
    });
  }

  return (
    <div className={styles.filterPanel}>
      <div className={styles.filterTop}>
        <label className={styles.searchBox}>
          <Search aria-hidden="true" />
          <span className={styles.srOnly}>Buscar projetos</span>
          <input
            onChange={(event) => setQuery((current) => ({ ...current, search: event.target.value }))}
            placeholder="Buscar por nome, descrição ou tecnologia…"
            type="search"
            value={query.search}
          />
        </label>
        {statuses.length > 1 && (
          <label className={styles.statusSelect}>
            <span className={styles.srOnly}>Status do projeto</span>
            <select onChange={(event) => setQuery((current) => ({ ...current, status: event.target.value || null }))} value={query.status ?? ""}>
              <option value="">Todos os status</option>
              {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </label>
        )}
        <p aria-live="polite" className={styles.resultCount}>
          {resultCount} {resultCount === 1 ? "projeto" : "projetos"}
        </p>
        {isQueryActive(query) && (
          <button className={styles.clearFilters} onClick={() => setQuery(() => emptyProjectQuery)} type="button">
            <X aria-hidden="true" /> Limpar
          </button>
        )}
      </div>

      <div aria-label="Filtrar por área" className={styles.filters} role="group">
        {projectFilters.map(({ id, label }) => {
          const count = id === "all" ? projects.length : projects.filter((project) => matchesProjectFilter(project, id)).length;
          if (id !== "all" && count === 0) return null;
          return (
            <button aria-pressed={query.category === id} className={query.category === id ? styles.activeFilter : undefined} key={id} onClick={() => setQuery((current) => ({ ...current, category: id }))} type="button">
              {label} <span className={styles.filterCount}>{count}</span>
            </button>
          );
        })}
      </div>

      {techs.length > 0 && (
        <div className={styles.techFilter}>
          <span className={styles.techFilterLabel}>Tecnologias</span>
          <div aria-label="Filtrar por tecnologia" className={styles.techChips} role="group">
            {shownTechs.map(({ label, count }) => {
              const isOn = selected.has(label.toLowerCase());
              return (
                <button aria-pressed={isOn} className={isOn ? styles.techChipOn : undefined} key={label} onClick={() => toggleTech(label)} type="button">
                  {label} <span className={styles.filterCount}>{count}</span>
                </button>
              );
            })}
            {techs.length > visibleTechLimit && (
              <button className={styles.moreTechs} onClick={() => setShowAllTechs((value) => !value)} type="button">
                {showAllTechs ? "ver menos" : `+ ${techs.length - visibleTechLimit} tecnologias`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const videoUrl = project.demoVideoUrl ? videoEmbedUrl(project.demoVideoUrl) : null;
  const hasMedia = project.screenshots.length > 0 || Boolean(project.demoVideoUrl);

  return (
    <article className={styles.project} data-reveal>
      {project.image ? <Image alt={`Prévia do projeto ${project.title}`} className={styles.projectImage} fill priority sizes="(min-width: 900px) 220px, (min-width: 640px) 30vw, 42vw" src={project.image} style={{ objectPosition: project.imagePosition ?? "center" }} /> : null}
      <div className={styles.projectDetails}>
        <span className={styles.projectStatus}>{project.status}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul aria-label="Tecnologias" className={styles.projectTechs}>{project.techs.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <div className={styles.projectLinks}>
          {project.githubUrl && <Link href={project.githubUrl} rel="noreferrer" target="_blank"><Github aria-hidden="true" />Ver código</Link>}
          {project.demoUrl && <Link href={project.demoUrl} rel="noreferrer" target="_blank"><ExternalLink aria-hidden="true" />Ver site</Link>}
        </div>
      </div>
      {hasMedia && (
        <details className={styles.projectMedia}>
          <summary>Ver capturas e demonstração</summary>
          {project.screenshots.length > 0 && (
            <div aria-label={`Capturas de tela de ${project.title}`} className={styles.screenshotGallery}>
              {project.screenshots.map((image, index) => <a href={image} key={image} rel="noreferrer" target="_blank"><Image alt={`${project.title}: captura de tela ${index + 1}`} height={160} src={image} width={280} /></a>)}
            </div>
          )}
          {project.demoVideoUrl && (videoUrl ? (
            <iframe allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" src={videoUrl} title={`Demonstração do projeto ${project.title}`} />
          ) : (
            <a href={project.demoVideoUrl} rel="noreferrer" target="_blank">Assistir à demonstração em vídeo</a>
          ))}
        </details>
      )}
    </article>
  );
}
