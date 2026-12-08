import type { StudyNote } from "@/lib/content/studies";

/** Only gists whose description contains this tag are shown in "Estudos". */
export const studyTag = "#estudo";

const maxCodeLength = 6000;

export type GistFile = {
  filename?: unknown;
  language?: unknown;
  raw_url?: unknown;
  size?: unknown;
};

export type GistSummary = {
  id?: unknown;
  description?: unknown;
  html_url?: unknown;
  public?: unknown;
  files?: unknown;
};

/** Picks the gist file to show: the first file that is not a README/Markdown note, or else the first one. */
export function pickGistFile(gist: GistSummary): GistFile | null {
  if (typeof gist.files !== "object" || gist.files === null) return null;
  const files = Object.values(gist.files as Record<string, GistFile>).filter(
    (file) => typeof file?.raw_url === "string" && file.raw_url.startsWith("https://gist.githubusercontent.com/")
  );
  return files.find((file) => file.language !== "Markdown") ?? files[0] ?? null;
}

/** True when a public gist was marked with the study tag. */
export function isStudyGist(gist: GistSummary): boolean {
  return gist.public === true &&
    typeof gist.description === "string" &&
    gist.description.toLowerCase().includes(studyTag);
}

/**
 * Turns a gist into a study note.
 * Description format: "Título | explicação #estudo" (the explanation is optional).
 */
export function gistToStudy(gist: GistSummary, file: GistFile, code: string): StudyNote | null {
  if (typeof gist.id !== "string" || typeof gist.html_url !== "string") return null;
  if (!gist.html_url.startsWith("https://gist.github.com/")) return null;

  const description = typeof gist.description === "string" ? gist.description : "";
  const clean = description.replace(new RegExp(studyTag, "gi"), "").replace(/\s+/g, " ").trim();
  const [rawTitle, ...rest] = clean.split("|");
  const filename = typeof file.filename === "string" ? file.filename : "Anotação";
  const language = typeof file.language === "string" && file.language ? file.language : "Texto";
  const trimmedCode = code.length > maxCodeLength ? `${code.slice(0, maxCodeLength)}\n// …` : code;

  return {
    id: `gist-${gist.id}`,
    source: "gist",
    topic: language,
    title: rawTitle?.trim() || filename,
    note: rest.join("|").trim(),
    language,
    code: trimmedCode.replace(/\s+$/, ""),
    link: gist.html_url
  };
}
