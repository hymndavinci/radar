// Regenerates README.md, radar.json and feed.xml from digests/.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { loadDigests, renderRepos } from "./digest.mjs";

const REPO = "https://github.com/hymndavinci/radar";
const RAW = "https://raw.githubusercontent.com/hymndavinci/radar/main";
const FEED_LIMIT = 30;

export function renderReadme(template, digests) {
  const [latest] = digests;
  const rows = digests.map(
    ({ date, repos }) =>
      `| [${date}](./digests/${date}.md) | ${repos.map((r) => `[${r.name.split("/")[1]}](${r.url})`).join(" · ")} |`,
  );
  const blocks = {
    latest: `## Latest: ${latest.date}\n\n${renderRepos(latest.repos)}`,
    archive: ["| Date | Repositories |", "| :--- | :--- |", ...rows].join("\n"),
  };
  let out = template;
  for (const [name, content] of Object.entries(blocks)) {
    const pattern = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
    if (!pattern.test(out)) throw new Error(`README.md is missing the "${name}" markers`);
    out = out.replace(pattern, (_, start, end) => `${start}\n${content}\n${end}`);
  }
  return out;
}

const xml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

export function renderFeed(digests) {
  const items = digests.slice(0, FEED_LIMIT).map(({ date, repos }) => {
    const url = `${REPO}/blob/main/digests/${date}.md`;
    const html = `<ol>${repos
      .map((r) => `<li><a href="${xml(r.url)}">${xml(r.name)}</a> (${xml(r.language)}): ${xml(r.summary)} ${xml(r.why)}</li>`)
      .join("")}</ol>`;
    return `    <item>
      <title>${xml(repos.map((r) => r.name.split("/")[1]).join(", "))}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(`${date}T09:00:00+07:00`).toUTCString()}</pubDate>
      <description>${xml(html)}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>radar</title>
    <link>${REPO}</link>
    <atom:link href="${RAW}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Five open-source repositories worth a look, every day.</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`;
}

export function build() {
  const digests = loadDigests();
  writeFileSync("README.md", renderReadme(readFileSync("README.md", "utf8"), digests));
  writeFileSync("radar.json", `${JSON.stringify({ digests }, null, 2)}\n`);
  writeFileSync("feed.xml", renderFeed(digests));
  return digests.length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`Built from ${build()} digests`);
}
