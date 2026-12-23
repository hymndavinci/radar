# radar

Five open-source repositories worth a look, every day. The focus is AI agents, developer tools, automation, and web engineering.

[![Build](https://github.com/hymndavinci/radar/actions/workflows/build.yml/badge.svg)](https://github.com/hymndavinci/radar/actions/workflows/build.yml)

<!-- latest:start -->
## Latest: 2026-12-22

1. **[NVIDIA/garak](https://github.com/NVIDIA/garak)** — `Python` · `12,000 stars`
   - LLM vulnerability scanner that probes for jailbreaks, prompt injection, and data leaks.
   - Good for testing your own model or agent before release.

2. **[affaan-m/ECC](https://github.com/affaan-m/ECC)** — `JavaScript` · `326,000 stars`
   - Agent harness optimization system with skills, memory, and security for Claude Code, Codex, Opencode, and Cursor.
   - A base for a coding agent setup that stays consistent across tools.

3. **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** — `Python` · `41,900 stars`
   - Personal trading agent built on LLMs.
   - A domain-specific agent with an architecture worth studying.

4. **[deepseek-ai/3FS](https://github.com/deepseek-ai/3FS)** — `C++` · `11,700 stars`
   - High-performance distributed file system for AI training and inference.
   - A storage design reference for large AI workloads.

5. **[HuskerMinion/techo5](https://github.com/HuskerMinion/techo5)** — `Go` · `1,800 stars`
   - Open firmware for the Echo Show 5: Alpine Linux, no Alexa, and a voice satellite for Home Assistant.
   - Turns an old device into local smart-home hardware.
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
