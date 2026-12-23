// Fallback picker: writes today's digest when nobody else has.
// Ranks young repositories by stars per day and takes one per category.
// Usage: node scripts/pick.mjs [--dry-run]
import { existsSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { build } from "./build.mjs";
import { loadDigests, plainText, renderDigest } from "./digest.mjs";

const DAY = 86_400_000;
const MAX_AGE_DAYS = 120;
const MIN_STARS = 200;

const CATEGORIES = [
  { name: "AI agents", topics: ["ai-agents", "agent"] },
  { name: "Developer tools", topics: ["developer-tools", "devtools"] },
  { name: "Automation", topics: ["automation", "workflow-automation"] },
  { name: "Web engineering", topics: ["frontend", "nextjs"] },
  { name: "Local AI and security", topics: ["local-llm", "appsec"] },
];

/** Digests are dated in WIB (UTC+7). */
export const today = (now = Date.now()) => new Date(now + 7 * 3_600_000).toISOString().slice(0, 10);

const ageInDays = (repo, now) => Math.max(1, Math.floor((now - Date.parse(repo.created_at)) / DAY));

export function isEligible(repo, seen) {
  return (
    !repo.fork &&
    !repo.archived &&
    Boolean(repo.language) &&
    Boolean(repo.license) &&
    plainText(repo.description ?? "").length >= 20 &&
    // Bought stars rarely come with forks.
    repo.forks_count >= repo.stargazers_count * 0.02 &&
    !/^awesome\b/i.test(repo.name) &&
    !OFF_TOPIC.test([repo.name, repo.description, ...(repo.topics ?? [])].join(" ")) &&
    !seen.has(repo.full_name.toLowerCase())
  );
}

const OFF_TOPIC = /uncensored|nsfw|jailbreak|crack(ed)?\b|cheat/i;

/** One repository per category, never the same owner twice. */
export function choose(candidates, seen, now) {
  const picks = [];
  const owners = new Set();
  const used = new Set(seen);
  for (const { category, repos } of candidates) {
    const [best] = repos
      .filter((r) => isEligible(r, used) && !owners.has(r.owner.login))
      .sort((a, b) => b.stargazers_count / ageInDays(b, now) - a.stargazers_count / ageInDays(a, now));
    if (!best) continue;
    owners.add(best.owner.login);
    used.add(best.full_name.toLowerCase());
    picks.push({ category, topic: best.matched, repo: best });
  }
  return picks;
}

export function toEntry({ repo, topic }, now) {
  const age = ageInDays(repo, now);
  const license = repo.license.spdx_id === "NOASSERTION" ? "custom license" : `${repo.license.spdx_id} license`;
  return {
    name: repo.full_name,
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    summary: plainText(repo.description),
    why: `Tagged ${topic}. ${age} ${age === 1 ? "day" : "days"} old, about ${Math.round(repo.stargazers_count / age).toLocaleString("en-US")} stars a day, ${license}.`,
  };
}

async function search(topic, since) {
  const q = `topic:${topic} created:>=${since} stars:>=${MIN_STARS}`;
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(
    `https://api.github.com/search/repositories?sort=stars&per_page=50&q=${encodeURIComponent(q)}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "hymndavinci-radar",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(20_000),
    },
  );
  if (!res.ok) throw new Error(`GitHub search for "${topic}" failed: HTTP ${res.status}`);
  return (await res.json()).items;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const now = Date.now();
  const date = today(now);
  const file = `digests/${date}.md`;
  if (existsSync(file) && !dryRun) return console.log(`${file} already exists, nothing to do`);

  const since = new Date(now - MAX_AGE_DAYS * DAY).toISOString().slice(0, 10);
  const candidates = [];
  for (const { name, topics } of CATEGORIES) {
    const repos = [];
    for (const topic of topics) repos.push(...(await search(topic, since)).map((repo) => ({ ...repo, matched: topic })));
    candidates.push({ category: name, repos });
  }
  const seen = new Set(loadDigests().flatMap((d) => d.repos.map((r) => r.name.toLowerCase())));
  const picks = choose(candidates, seen, now);
  if (picks.length < 5) throw new Error(`Only ${picks.length} repositories qualified, expected 5`);

  const markdown = renderDigest(
    { date, repos: picks.map((pick) => toEntry(pick, now)) },
    "<sub>Picked automatically from GitHub search. Summaries are the projects' own descriptions.</sub>",
  );
  if (dryRun) return console.log(markdown);
  writeFileSync(file, markdown);
  build();
  console.log(`Wrote ${file}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
