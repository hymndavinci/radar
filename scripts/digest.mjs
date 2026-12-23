// Reads and writes digest files. The Markdown in digests/ is the only source
// of truth: README.md, radar.json and feed.xml are generated from it.
import { readdirSync, readFileSync } from "node:fs";

const ITEM = /^\d+\.\s+\*\*\[([^\]]+)\]\((https:\/\/github\.com\/[^)\s]+)\)\*\*\s+—\s+`([^`]+)`\s+·\s+`([\d.,]+)(k?) stars`/;

/** "12.0k" -> 12000, "6,221" -> 6221 */
export function parseStars(number, suffix = "") {
  const value = Number(number.replaceAll(",", ""));
  return Math.round(suffix ? value * 1000 : value);
}

export function parseDigest(date, markdown) {
  const repos = [];
  for (const line of markdown.split("\n")) {
    const item = line.match(ITEM);
    if (item) {
      const [, name, url, language, stars, suffix] = item;
      repos.push({ name, url, language, stars: parseStars(stars, suffix), summary: "", why: "" });
      continue;
    }
    const note = line.match(/^\s+-\s+(.+)$/);
    const current = repos.at(-1);
    if (!note || !current) continue;
    if (!current.summary) current.summary = note[1].trim();
    else if (!current.why) current.why = note[1].trim();
  }
  if (repos.length === 0) throw new Error(`digests/${date}.md has no entries in the expected format`);
  for (const repo of repos) {
    if (!repo.summary) throw new Error(`digests/${date}.md: ${repo.name} has no summary`);
  }
  return { date, repos };
}

/** Every digest, newest first. */
export function loadDigests(dir = "digests") {
  return readdirSync(dir)
    .filter((file) => /^\d{4}-\d{2}-\d{2}\.md$/.test(file))
    .sort()
    .reverse()
    .map((file) => parseDigest(file.slice(0, 10), readFileSync(`${dir}/${file}`, "utf8")));
}

/** Repository descriptions are written by strangers: keep them plain text. */
export function plainText(text, max = 200) {
  const clean = text.replace(/[<>[\]`*_|\\]/g, "").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

export function renderRepos(repos) {
  return repos
    .map((repo, i) =>
      [
        `${i + 1}. **[${repo.name}](${repo.url})** — \`${repo.language}\` · \`${repo.stars.toLocaleString("en-US")} stars\``,
        `   - ${repo.summary}`,
        ...(repo.why ? [`   - ${repo.why}`] : []),
      ].join("\n"),
    )
    .join("\n\n");
}

export function renderDigest({ date, repos }, note = "") {
  return `# GitHub Radar — ${date}\n\n${renderRepos(repos)}\n${note ? `\n${note}\n` : ""}`;
}
