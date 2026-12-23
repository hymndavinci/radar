# radar

Five open-source repositories worth a look, every day. The focus is AI agents, developer tools, automation, and web engineering.

[![Build](https://github.com/hymndavinci/radar/actions/workflows/build.yml/badge.svg)](https://github.com/hymndavinci/radar/actions/workflows/build.yml)

<!-- latest:start -->
## Latest: 2026-12-23

1. **[NVIDIA/NOCA](https://github.com/NVIDIA/NOCA)** — `Python` · `10,725 stars`
   - NVIDIA NOCA lets an agent operate a desktop, browser, and terminal in an isolated environment.
   - Try a workflow that downloads a report in the browser and checks its contents in the terminal.

2. **[alibaba/open-code-review](https://github.com/alibaba/open-code-review)** — `Go` · `60,289 stars`
   - Open Code Review combines rule-based checks with AI agents that comment on specific lines of code.
   - Try it on a pull request that changes how concurrent workers share data.

3. **[earendil-works/pi](https://github.com/earendil-works/pi)** — `TypeScript` · `128,885 stars`
   - Pi provides a common API for language models, an agent loop, and a terminal interface.
   - You can compare two models on the same coding task without rewriting the integration.

4. **[Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev)** — `HTML` · `7,823 stars`
   - This collection includes more than 40 interface transitions and instructions for coding agents.
   - Compare several ways to expand a card into a detail page and see which one keeps the selected item easiest to follow.

5. **[danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams)** — `Rust` · `3,832 stars`
   - Rusty Teams is a native desktop client for Microsoft Teams chat.
   - If you mainly use Teams for messaging, compare its startup time and memory use with the official app.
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
| [2026-12-23](./digests/2026-12-23.md) | [NOCA](https://github.com/NVIDIA/NOCA) · [open-code-review](https://github.com/alibaba/open-code-review) · [pi](https://github.com/earendil-works/pi) · [transitions.dev](https://github.com/Jakubantalik/transitions.dev) · [rusty-teams](https://github.com/danieldaeschle/rusty-teams) |
| [2026-12-22](./digests/2026-12-22.md) | [garak](https://github.com/NVIDIA/garak) · [ECC](https://github.com/affaan-m/ECC) · [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) · [3FS](https://github.com/deepseek-ai/3FS) · [techo5](https://github.com/HuskerMinion/techo5) |
| [2026-12-21](./digests/2026-12-21.md) | [GNM](https://github.com/google/GNM) · [jcode](https://github.com/1jehuang/jcode) · [VoiceStudio](https://github.com/debpalash/VoiceStudio) · [OpenHack](https://github.com/openhackai/OpenHack) · [ag-ui](https://github.com/ag-ui-protocol/ag-ui) |
| [2026-12-20](./digests/2026-12-20.md) | [cinetic](https://github.com/Leonxlnx/cinetic) · [anarlog](https://github.com/fastrepl/anarlog) · [knolo-core](https://github.com/HiveForensics-AI/knolo-core) · [hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) · [ds4](https://github.com/antirez/ds4) |
<!-- archive:end -->

## How it works

Each digest is one Markdown file in [`digests/`](./digests). A workflow turns those files into this page, the JSON, and the feed.

If a day has no digest by 23:17 WIB, [a fallback script](./scripts/pick.mjs) picks five repositories from GitHub search. It takes the fastest-growing one per category and skips anything already featured, unlicensed, or with a suspicious ratio of stars to forks. Those digests say they were picked automatically.

Being listed is not a security review. Check a project before you run it.

---
<sub>Maintained by [@hymndavinci](https://github.com/hymndavinci) · [hymndavinci.me](https://hymndavinci.me) · [MIT](./LICENSE)</sub>
