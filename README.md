# radar

Five open-source repositories worth a look, every day. The focus is AI agents, developer tools, automation, and web engineering.

[![Build](https://github.com/hymndavinci/radar/actions/workflows/build.yml/badge.svg)](https://github.com/hymndavinci/radar/actions/workflows/build.yml)

<!-- latest:start -->
## Latest: 2026-12-24

1. **[pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai)** — `Python` · `21,901 stars`
   - Pydantic AI is a Python framework for building agents with typed tools and structured outputs.
   - Define a Pydantic model for the result and the agent can retry invalid responses with feedback from the validator.

2. **[jdx/mise](https://github.com/jdx/mise)** — `Rust` · `37,339 stars`
   - mise manages development tools, environment variables, and tasks in a project configuration file.
   - Two projects can pin different Node versions, and mise switches between them as you change directories.

3. **[temporalio/temporal](https://github.com/temporalio/temporal)** — `Go` · `25,238 stars`
   - Temporal runs workflows and records their progress in an event history.
   - If a worker crashes halfway through a long job, another worker can replay that history without rerunning activities already recorded as complete.

4. **[mswjs/msw](https://github.com/mswjs/msw)** — `TypeScript` · `18,402 stars`
   - Mock Service Worker intercepts network requests in browsers and Node.js to simulate API responses.
   - Reuse the same handlers in a browser demo and automated tests to see how the UI handles a rate limit without changing the API client.

5. **[biomejs/biome](https://github.com/biomejs/biome)** — `Rust` · `26,512 stars`
   - Biome formats and lints web projects through a command-line tool and a language server.
   - Run `biome check --staged` before a commit to catch formatting and lint issues in staged files without scanning the whole project.
<!-- latest:end -->

## Follow along

- **RSS:** add `https://raw.githubusercontent.com/hymndavinci/radar/main/feed.xml` to your reader.
- **JSON:** every digest is in [`radar.json`](https://raw.githubusercontent.com/hymndavinci/radar/main/radar.json), no key needed.
- **AI agents:** copy [`skills/radar`](./skills/radar) into your agent's skills folder, such as `~/.claude/skills/`. Then ask "what's on the radar today?" or "find me a local text-to-speech tool on radar".

## Archive

Star counts are from the day each repository was featured.

<!-- archive:start -->
| Date | Repositories |
| :--- | :--- |
| [2026-12-24](./digests/2026-12-24.md) | [pydantic-ai](https://github.com/pydantic/pydantic-ai) · [mise](https://github.com/jdx/mise) · [temporal](https://github.com/temporalio/temporal) · [msw](https://github.com/mswjs/msw) · [biome](https://github.com/biomejs/biome) |
| [2026-12-23](./digests/2026-12-23.md) | [NOCA](https://github.com/NVIDIA/NOCA) · [open-code-review](https://github.com/alibaba/open-code-review) · [pi](https://github.com/earendil-works/pi) · [transitions.dev](https://github.com/Jakubantalik/transitions.dev) · [rusty-teams](https://github.com/danieldaeschle/rusty-teams) |
| [2026-12-22](./digests/2026-12-22.md) | [garak](https://github.com/NVIDIA/garak) · [ECC](https://github.com/affaan-m/ECC) · [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) · [3FS](https://github.com/deepseek-ai/3FS) · [techo5](https://github.com/HuskerMinion/techo5) |
| [2026-12-21](./digests/2026-12-21.md) | [GNM](https://github.com/google/GNM) · [jcode](https://github.com/1jehuang/jcode) · [VoiceStudio](https://github.com/debpalash/VoiceStudio) · [OpenHack](https://github.com/openhackai/OpenHack) · [ag-ui](https://github.com/ag-ui-protocol/ag-ui) |
| [2026-12-20](./digests/2026-12-20.md) | [cinetic](https://github.com/Leonxlnx/cinetic) · [anarlog](https://github.com/fastrepl/anarlog) · [knolo-core](https://github.com/HiveForensics-AI/knolo-core) · [hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) · [ds4](https://github.com/antirez/ds4) |
<!-- archive:end -->

## How it works

Each digest is one Markdown file in [`digests/`](./digests). An AI agent picks the repositories and writes the notes. A workflow [checks each digest](./scripts/accept.mjs) before publishing it, then updates this page, the JSON, and the feed.

If a day has no digest by 23:17 WIB, [a fallback script](./scripts/pick.mjs) picks five repositories from GitHub search. It takes the fastest-growing one per category and skips anything already featured, unlicensed, or with a suspicious ratio of stars to forks. Those digests say they were picked automatically.

Being listed is not a security review. Check a project before you run it.

---
<sub>Maintained by [@hymndavinci](https://github.com/hymndavinci) · [hymndavinci.me](https://hymndavinci.me) · [MIT](./LICENSE)</sub>
