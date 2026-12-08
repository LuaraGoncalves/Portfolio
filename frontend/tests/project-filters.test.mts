import assert from "node:assert/strict";
import test from "node:test";

import { collectStatuses, collectTechs, emptyProjectQuery, filterProjects, matchesProjectFilter } from "../lib/projects/project-filters.ts";
import { parseProjectsResponse } from "../lib/projects/portfolio-project-response.ts";
import { getProjectViewState } from "../lib/projects/project-view-state.ts";

const project = {
  id: "project-1",
  title: "Florae",
  image: "/projects/florae-garden.png",
  description: "Um catálogo de plantas.",
  techs: ["React", "TypeScript", "ASP.NET Core"],
  githubUrl: "https://github.com/LuaraGoncalves/Florae",
  demoUrl: "https://florae-garden.netlify.app",
  status: "Concluído",
  imagePosition: null,
  screenshots: [],
  demoVideoUrl: null
};

test("shows a project in the matching front-end and back-end filters", () => {
  assert.equal(matchesProjectFilter(project, "frontend"), true);
  assert.equal(matchesProjectFilter(project, "backend"), true);
});

test("does not show a project in unrelated categories", () => {
  assert.equal(matchesProjectFilter(project, "database"), false);
});

test("the all filter keeps any project", () => {
  assert.equal(matchesProjectFilter({ ...project, techs: [] }, "all"), true);
});

const api = { ...project, id: "project-2", title: "Reelvio API", description: "API de vídeos.", techs: ["C#", "ASP.NET Core", "PostgreSQL", "Docker"], status: "Em andamento" };

test("full stack needs both back-end and front-end technologies", () => {
  assert.equal(matchesProjectFilter(project, "fullstack"), true);
  assert.equal(matchesProjectFilter(api, "fullstack"), false);
  assert.equal(matchesProjectFilter(api, "devops"), true);
});

test("lists technologies by how many projects use them", () => {
  const techs = collectTechs([project, api]);
  assert.deepEqual(techs[0], { label: "ASP.NET Core", count: 2 });
  assert.equal(techs.length, 6);
  assert.deepEqual(collectStatuses([project, api]), ["Concluído", "Em andamento"]);
});

test("selected technologies, status and search narrow the list together", () => {
  const all = [project, api];
  assert.deepEqual(filterProjects(all, { ...emptyProjectQuery, techs: ["asp.net core"] }).length, 2);
  assert.deepEqual(filterProjects(all, { ...emptyProjectQuery, techs: ["ASP.NET Core", "React"] }).map((p) => p.title), ["Florae"]);
  assert.deepEqual(filterProjects(all, { ...emptyProjectQuery, status: "Em andamento" }).map((p) => p.title), ["Reelvio API"]);
  assert.deepEqual(filterProjects(all, { ...emptyProjectQuery, search: "catalogo" }).map((p) => p.title), ["Florae"]);
});

test("accepts a complete project response from the API", () => {
  assert.deepEqual(parseProjectsResponse(true, [project]), [project]);
});

test("rejects failed or malformed API responses", () => {
  assert.equal(parseProjectsResponse(false, [project]), null);
  assert.equal(parseProjectsResponse(true, { projects: [project] }), null);
  assert.equal(parseProjectsResponse(true, [{ title: "No fields" }]), null);
});

test("reports loading, API error, empty list, and loaded projects separately", () => {
  assert.equal(getProjectViewState(null, true), "loading");
  assert.equal(getProjectViewState(null, false), "error");
  assert.equal(getProjectViewState([], false), "empty");
  assert.equal(getProjectViewState([project], false), "ready");
});
