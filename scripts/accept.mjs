// Takes a digest from a digest/YYYY-MM-DD branch and writes it to the working
// tree, which must be main. Only that one file is ever read from the branch.
// Usage: node scripts/accept.mjs digest/2026-12-25
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { build } from "./build.mjs";
import { loadDigests, parseDigest, renderDigest } from "./digest.mjs";
import { today } from "./pick.mjs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

export function dateFromBranch(branch, now = Date.now()) {
  const date = branch.match(/^digest\/(\d{4}-\d{2}-\d{2})$/)?.[1];
  if (!date) throw new Error(`Branch "${branch}" is not named digest/YYYY-MM-DD`);
  // Yesterday is allowed so a late push still lands.
  if (date !== today(now) && date !== today(now - 86_400_000)) {
    throw new Error(`${date} is not today or yesterday in WIB (today is ${today(now)})`);
  }
  return date;
}

/** `changes` is the output of: git diff --raw --no-renames main...branch */
export function checkChanges(changes, date) {
  const lines = changes.trim().split("\n").filter(Boolean);
  const expected = `digests/${date}.md`;
  const [mode, path] = [lines[0]?.split(" ")[1], lines[0]?.split("\t")[1]];
  if (lines.length !== 1 || path !== expected || !/ A\t/.test(lines[0]) || mode !== "100644") {
    throw new Error(`The branch must add ${expected} and change nothing else. It has:\n${changes.trim() || "no changes"}`);
  }
}

export function checkDigest(date, markdown, published) {
  const digest = parseDigest(date, markdown);
  const seen = new Set(published.flatMap((d) => d.repos.map((r) => r.name.toLowerCase())));
  if (digest.repos.length !== 5) throw new Error(`Expected 5 repositories, found ${digest.repos.length}`);
  for (const { name, url, summary, why } of digest.repos) {
    if (url !== `https://github.com/${name}`) throw new Error(`${name} links to ${url}`);
    if (seen.has(name.toLowerCase())) throw new Error(`${name} was already featured`);
    seen.add(name.toLowerCase());
    if (!why) throw new Error(`${name} needs a second line on why it is worth a look`);
    for (const text of [summary, why]) {
      if (text.length > 400 || /<|\]\(|https?:/.test(text)) {
        throw new Error(`${name}: notes must be plain text, without links or HTML, up to 400 characters`);
      }
    }
  }
  return digest;
}

async function checkExists(name) {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/repos/${name}`, {
    headers: { "User-Agent": "hymndavinci-radar", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`${name}: GitHub answered HTTP ${res.status}`);
}

async function main(branch) {
  const date = dateFromBranch(branch);
  const ref = `origin/${branch}`;
  checkChanges(git("diff", "--raw", "--no-renames", `HEAD...${ref}`), date);
  const digest = checkDigest(date, git("show", `${ref}:digests/${date}.md`), loadDigests());
  for (const { name } of digest.repos) await checkExists(name);
  // Written from the parsed data, so anything outside the format is dropped.
  writeFileSync(`digests/${date}.md`, renderDigest(digest), { flag: "wx" });
  build();
  console.log(`Accepted digests/${date}.md`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv[2] ?? "");
