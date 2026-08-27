import { githubStats } from "@/lib/data";

type Repo = { language: string | null; fork: boolean };

// Live numbers from the GitHub API, refreshed daily; falls back to the
// hand-written values in data.ts if the API is down or rate limited.
export async function getGithubStats() {
  const user = githubStats.username;
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`, { next: { revalidate: 86400 } }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100`, { next: { revalidate: 86400 } }),
    ]);
    if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API error");

    const profile = (await profileRes.json()) as { public_repos: number };
    const repos = (await reposRes.json()) as Repo[];

    const counts = new Map<string, number>();
    repos
      .filter((r) => !r.fork && r.language)
      .forEach((r) => counts.set(r.language!, (counts.get(r.language!) || 0) + 1));

    const topLanguages = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);

    return {
      publicRepos: profile.public_repos,
      topLanguages: topLanguages.length ? topLanguages : githubStats.topLanguages,
    };
  } catch {
    return { publicRepos: githubStats.publicRepos, topLanguages: githubStats.topLanguages };
  }
}
