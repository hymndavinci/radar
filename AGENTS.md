# Adding a digest

1. Run `git pull --rebase` first. A workflow also commits to `main`.
2. Create `digests/YYYY-MM-DD.md`, dated in WIB (UTC+7), with exactly five repositories. Never repeat one that is already in `radar.json`.
3. Write in English, in this format:

```markdown
# GitHub Radar — 2026-12-24

1. **[owner/name](https://github.com/owner/name)** — `Language` · `1,234 stars`
   - What it is, in one sentence.
   - Why it is worth a look, in one sentence.
```

4. Take star counts from the GitHub API on the day of writing.
5. Commit only the digest. `README.md`, `radar.json`, and `feed.xml` are generated on push.

`npm test` checks the format.
