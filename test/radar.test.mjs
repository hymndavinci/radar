import assert from "node:assert/strict";
import { test } from "node:test";
import { renderFeed, renderReadme } from "../scripts/build.mjs";
import { loadDigests, parseDigest, parseStars, plainText, renderDigest } from "../scripts/digest.mjs";
import { choose, isEligible, toEntry, today } from "../scripts/pick.mjs";

const NOW = Date.parse("2026-12-24T00:00:00Z");
const repo = (over = {}) => ({
  full_name: "acme/tool", name: "tool", html_url: "https://github.com/acme/tool", owner: { login: "acme" },
  description: "A tool that does one thing well", language: "Go", license: { spdx_id: "MIT" },
  stargazers_count: 1000, forks_count: 80, fork: false, archived: false, created_at: "2026-12-14T00:00:00Z", ...over,
});

test("every published digest parses, with five repositories and no repeats", () => {
  const digests = loadDigests();
  for (const d of digests) assert.equal(d.repos.length, 5, d.date);
  const names = digests.flatMap((d) => d.repos.map((r) => r.name.toLowerCase()));
  assert.equal(new Set(names).size, names.length);
});

test("both star formats are read", () => {
  assert.equal(parseStars("6,221"), 6221);
  assert.equal(parseStars("12.0", "k"), 12000);
});

test("a digest survives a round trip", () => {
  const entry = toEntry({ topic: "ai-agents", repo: repo() }, NOW);
  assert.deepEqual(parseDigest("2026-12-24", renderDigest({ date: "2026-12-24", repos: [entry] }, "note")).repos, [entry]);
  assert.match(entry.why, /10 days old, about 100 stars a day, MIT license/);
});

test("a malformed digest fails loudly", () => {
  assert.throws(() => parseDigest("2026-01-01", "# Nothing here"), /expected format/);
});

test("descriptions cannot inject markup or links", () => {
  assert.equal(plainText("Hi <img src=x> [click](https://evil.test) `x`\n# y"), "Hi img src=x click( x # y");
});

test("dates follow WIB, not UTC", () => {
  assert.equal(today(Date.parse("2026-12-23T16:59:00Z")), "2026-12-23");
  assert.equal(today(Date.parse("2026-12-23T17:01:00Z")), "2026-12-24");
});

test("weak, repeated and suspicious repositories are skipped", () => {
  assert.equal(isEligible(repo(), new Set()), true);
  assert.equal(isEligible(repo(), new Set(["acme/tool"])), false);
  assert.equal(isEligible(repo({ license: null }), new Set()), false);
  assert.equal(isEligible(repo({ description: null }), new Set()), false);
  assert.equal(isEligible(repo({ forks_count: 3 }), new Set()), false);
  assert.equal(isEligible(repo({ topics: ["uncensored"] }), new Set()), false);
});

test("the fastest grower wins and an owner appears once", () => {
  const slow = repo({ full_name: "b/slow", owner: { login: "b" }, stargazers_count: 1500, created_at: "2026-09-14T00:00:00Z" });
  const second = repo({ full_name: "acme/other" });
  const picks = choose([{ category: "A", repos: [slow, repo()] }, { category: "B", repos: [second, slow] }], new Set(), NOW);
  assert.deepEqual(picks.map((p) => p.repo.full_name), ["acme/tool", "b/slow"]);
});

test("README and feed are generated and escaped", () => {
  const digests = [{ date: "2026-12-24", repos: [{ name: "a/b", url: "https://github.com/a/b", language: "C", stars: 1, summary: "R&D $1", why: "" }] }];
  const readme = renderReadme("<!-- latest:start --><!-- latest:end -->\n<!-- archive:start -->old<!-- archive:end -->", digests);
  assert.match(readme, /R&D \$1/);
  assert.doesNotMatch(readme, /old/);
  assert.match(renderFeed(digests), /R&amp;amp;D/);
  assert.throws(() => renderReadme("no markers", digests), /markers/);
});
