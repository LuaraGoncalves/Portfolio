import { gistToStudy, isStudyGist, pickGistFile, type GistSummary } from "@/lib/studies/gist-studies";
import { profile } from "@/lib/content/portfolio";
import type { StudyNote } from "@/lib/content/studies";

/** How long GitHub answers are reused before asking again (seconds). */
const cacheSeconds = 3600;
const maxGists = 12;

function githubUser() {
  return new URL(profile.githubUrl).pathname.split("/").filter(Boolean)[0] ?? "";
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
    "X-GitHub-Api-Version": "2022-11-28"
  };
  // Optional: a read-only token raises the GitHub rate limit. Without it, 60 requests per hour are allowed.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

/**
 * Loads the public gists marked with "#estudo" and turns them into study notes.
 * Any failure returns an empty list, so the section still shows the local notes.
 */
export async function getGistStudies(): Promise<StudyNote[]> {
  const user = githubUser();
  if (!user) return [];

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/gists?per_page=50`, {
      headers: githubHeaders(),
      next: { revalidate: cacheSeconds },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return [];

    const data: unknown = await response.json();
    if (!Array.isArray(data)) return [];

    const gists = (data as GistSummary[]).filter(isStudyGist).slice(0, maxGists);
    const notes = await Promise.all(gists.map(async (gist) => {
      const file = pickGistFile(gist);
      if (!file || typeof file.raw_url !== "string") return null;
      try {
        const raw = await fetch(file.raw_url, { next: { revalidate: cacheSeconds }, signal: AbortSignal.timeout(5000) });
        if (!raw.ok) return null;
        return gistToStudy(gist, file, await raw.text());
      } catch {
        return null;
      }
    }));

    return notes.filter((note): note is StudyNote => note !== null);
  } catch {
    return [];
  }
}
