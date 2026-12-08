import assert from "node:assert/strict";
import test from "node:test";

import { gistToStudy, isStudyGist, pickGistFile } from "../lib/studies/gist-studies.ts";

const gist = {
  id: "abc123",
  public: true,
  description: "Endpoint com Minimal API | Results.Ok deixa a resposta explícita. #estudo",
  html_url: "https://gist.github.com/LuaraGoncalves/abc123",
  files: {
    "README.md": { filename: "README.md", language: "Markdown", raw_url: "https://gist.githubusercontent.com/x/readme" },
    "minimal-api.cs": { filename: "minimal-api.cs", language: "C#", raw_url: "https://gist.githubusercontent.com/x/code" }
  }
};

test("only public gists with the study tag are used", () => {
  assert.equal(isStudyGist(gist), true);
  assert.equal(isStudyGist({ ...gist, description: "Rascunho qualquer" }), false);
  assert.equal(isStudyGist({ ...gist, public: false }), false);
});

test("prefers the code file over a Markdown note", () => {
  assert.equal(pickGistFile(gist)?.filename, "minimal-api.cs");
});

test("ignores files that are not served by GitHub", () => {
  assert.equal(pickGistFile({ files: { "a.cs": { filename: "a.cs", raw_url: "https://example.com/a" } } }), null);
});

test("maps title, explanation, topic and link from the gist", () => {
  const file = pickGistFile(gist);
  assert.ok(file);
  const study = gistToStudy(gist, file, "app.MapGet(\"/\", () => \"ok\");\n\n");
  assert.deepEqual(study, {
    id: "gist-abc123",
    source: "gist",
    topic: "C#",
    title: "Endpoint com Minimal API",
    note: "Results.Ok deixa a resposta explícita.",
    language: "C#",
    code: "app.MapGet(\"/\", () => \"ok\");",
    link: "https://gist.github.com/LuaraGoncalves/abc123"
  });
});

test("falls back to the file name when the description is only the tag", () => {
  const file = pickGistFile(gist);
  assert.ok(file);
  assert.equal(gistToStudy({ ...gist, description: "#estudo" }, file, "x")?.title, "minimal-api.cs");
});

test("rejects gists with an unexpected link", () => {
  const file = pickGistFile(gist);
  assert.ok(file);
  assert.equal(gistToStudy({ ...gist, html_url: "https://evil.example/abc" }, file, "x"), null);
});
