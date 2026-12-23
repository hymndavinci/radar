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
5. Commit only the digest. `README.md`, `radar.json`, and `feed.xml` are generated.
6. Push to a branch named `digest/YYYY-MM-DD`, not to `main`:

   ```sh
   git fetch origin
   git switch -C digest/YYYY-MM-DD origin/main
   git add digests/YYYY-MM-DD.md
   git commit -m "chore(radar): add digest for YYYY-MM-DD"
   git push origin digest/YYYY-MM-DD
   ```

[A workflow](./.github/workflows/publish.yml) checks the branch, publishes the digest to `main`, and deletes the branch. It accepts only today's or yesterday's date, one new file, five repositories that exist and were not featured before, and plain-text notes. If it rejects the branch, read the run's log, fix the digest, and push the same branch again.

`npm test` checks the format.
