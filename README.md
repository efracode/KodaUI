<div align="center">

<img src="assets/logo.svg" width="96" height="96" alt="Koda UI Logo" />

# Koda UI

**Koda UI & Runtime Harness for Google Antigravity — by EFRA**

**English (Current)** | [简体中文](./docs/README.zh-CN.md)

<p>
  <a href="https://github.com/efracode/KodaUI/releases"><img src="https://img.shields.io/github/v/release/efracode/KodaUI?style=flat-square&color=00e65b&label=Release" alt="Latest Release" /></a>
  <img src="https://img.shields.io/badge/Version-1.1.0-0f172a?style=flat-square" alt="Version 1.1.0" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20Universal%20%7C%20Linux-1e293b?style=flat-square" alt="Platform" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-10b981?style=flat-square" alt="License: GPL-3.0" /></a>
  <a href="./NOTICE"><img src="https://img.shields.io/badge/Author-EFRA-00e65b?style=flat-square" alt="Author: EFRA" /></a>
</p>

[Specifications](#software-engineering-specifications) · [Architecture](#architecture--engineering-invariants) · [Capabilities](#core-capabilities) · [Quick Start](#quick-start) · [Development](#development--verification) · [Security](#security--code-signing) · [License](#license-attribution--citation)

<p>
  <a href="./docs/ROADMAP.md">Roadmap &amp; Channel Registry</a> ·
  <a href="./docs/host-compat/matrix.md">Host Compatibility Matrix</a> ·
  <a href="./CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/efracode/KodaUI/releases">Releases</a> ·
  <a href="https://github.com/efracode/KodaUI/discussions">Discussions</a> ·
  <a href="https://github.com/efracode/KodaUI/issues">Issues</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.webp" />
  <img src="assets/screenshots/hero-dark.webp" width="100%" alt="Koda UI v1.1.0 showcase" />
</picture>

<sub>Rendered frame-by-frame against this repository's front-end source. All workspaces and conversations shown are fictional.</sub>

</div>

> **Non-Affiliation & Trademark Notice**: **Koda UI is an independent open-source project by EFRA and is not affiliated with or endorsed by Google LLC.** References to "Antigravity" and "Google" describe host compatibility only.

---

## Software Engineering Specifications

### 1. System & Environment Requirements
| Specification | Requirement | Notes |
| :--- | :--- | :--- |
| **Plugin Slug / Package** | `koda-ui` (`v1.0.13`) | Standalone directory `~/.gemini/config/plugins/koda-ui` (never overwrites `obsidian-prism`) |
| **Runtime Engine** | Node.js `>= 22.0.0` | Strictly `0` third-party `node_modules` runtime dependencies; built-ins & Web APIs only |
| **Supported OS** | Windows 10/11 (`x64`), macOS (`arm64` / `x64` Universal), Linux (`x64`) | Native C# watcher/installer on Windows; Swift launcher/installer on macOS; portable shell installer on Linux |
| **Transport & Isolation** | Local CDP (`127.0.0.1`, `--remote-debugging-port=0`) | Strict CDP allowlist (`Page.*`, `Runtime.*`, `Target.*`, `Browser.close`); zero `app.asar` or host SQLite mutation |
| **Configuration Schema** | [`src/config/schema.cjs`](./src/config/schema.cjs) | Single source of truth aligned 100% with [`config.example.json`](./config.example.json) |
| **Localization** | 9 first-class locales | `en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `es`, `fr`, `de`, `tr` (`0` CJK characters in non-CJK locales) |

### 2. Antigravity Host Version Support Matrix
| Antigravity Host Version | Support Status | Verified Capabilities |
| :--- | :--- | :--- |
| **`v2.39.x+`** *(Current)* | **Full Support** | Paired `core.cloudCodeService` weekly quota, Lexical slash-pill Auto-Compact (`contextGuard`), nested effort-span `shortModelName`, HD-2D WebGL2 Pixel Tavern, 740px Bond Codex, live `Open Settings` bridge |
| **`v2.35.0 – v2.38.x`** | **Full Support** | 19 lazy on-demand channels, 512K Context Vial, 2D/3D Periodic Model Picker, Thought Translator, Omni Viewer, Inline Diff |
| **`v2.33.0 – v2.34.x`** | **Baseline Support** | Core `Ch1` microkernel themes, Dock UI, telemetry fallback, workbench & sidebar enhancements |
| **`< v2.33.0`** | **Unsupported** | Legacy Electron/DOM anchors are not guaranteed; upgrade Antigravity first |

> Full selector & compatibility probes live in [`docs/host-compat/matrix.md`](./docs/host-compat/matrix.md) (`node scripts/probe-host-compat.mjs --live`).

### 3. Architectural Layers & Quality Gates
| Layer / Gate | Contract | Enforcement |
| :--- | :--- | :--- |
| **DAG Layering (`L0 -> L4`)** | `L0` utils/config -> `L1` channels/compiler -> `L2` platform -> `L3` daemon -> `L4` entrypoints (`0` cycles, `0` `.cjs` requiring `.mjs`) | `Law 1` (`npm run test:gates`) |
| **Module Size Ratchet** | New modules strictly `<= 800` lines and `<= 40 KB`; legacy monoliths non-growing | `Law 2` |
| **Payload Budgets** | `Ch1` `< 390,000 B` across `auto` + 9 locales; `pulse-vial-bridge.js < 31,000 B`; `configRefresh < 4,096 B`; 19 lazy channels `0 B` when `off` | `Law 4` & `Law 4+` |
| **Security & DOM Safety** | `0` `innerHTML` / `outerHTML` / `insertAdjacentHTML`; `0` `:has(`; `100%` ASCII CSS; `127.0.0.1` loopback-only servers; SHA-256 verified auto-updates | `Law 6a`, `Law 6b`, `Law 7a–7e` |
| **Version SSOT & Release** | [`package.json`](./package.json) `version` synced across 37 static anchors + [`CHANGELOG.md`](./CHANGELOG.md) via `node scripts/bump-version.mjs` | `Law 3` (`npm run version:check`) |

---

## Architecture & Engineering Invariants

**Koda UI (`v1.1.0`)** attaches cleanly to Antigravity `v2.33.0+` over local CDP (`--remote-debugging-port=0`) with a lean `Ch1` microkernel and 17 lazy, zero-overhead-when-off channels (`Ch2–Ch17`).

```mermaid
flowchart LR
  Host["Antigravity Host<br/>(CDP 127.0.0.1)"] <--> Daemon["Koda UI Daemon<br/>(Node >= 22 / Zero npm deps)"]
  Daemon --> Ch1["Ch1 Core Microkernel<br/>(< 390 KB LZSS)"]
  Daemon --> Channels["Ch2-Ch17 On-Demand<br/>(0 B when disabled)"]
  Daemon --> Services["127.0.0.1 Loopback Services<br/>(Omni / Thought / Wallpaper / Telemetry)"]
```

| Invariant | Enforcement | Reference |
| :--- | :--- | :--- |
| **Core Boot Budget (`Ch1`)** | Strictly `< 390,000 B` across `auto` + all 9 locales | [`src/channels/registry.cjs`](./src/channels/registry.cjs) |
| **Zero Runtime Dependencies** | `0` third-party `node_modules`; Node >= 22 built-ins & Web APIs only | [`package.json`](./package.json) |
| **Zero Host Mutation** | Never patches `app.asar`; never opens `state.vscdb` or live `conversations/*.db` | [`.github/SECURITY.md`](./.github/SECURITY.md) |
| **300Hz Zero-Degradation** | Keeps `backdrop-filter` intact; `0` `:has(`; expands top-level `:is()`; `0fps` idle sleep | [`docs/ROADMAP.md`](./docs/ROADMAP.md) |
| **9 First-Class Locales** | `en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `es`, `fr`, `de`, `tr` (`0` CJK in non-CJK locales) | [`i18n-locales.js`](./i18n-locales.js) |

---

## Core Capabilities

| Area | Channel | Highlights |
| :--- | :--- | :--- |
| **Optical Themes & Full-UI Presets** | `Ch1` | Neutral **Obsidian Dark** (default) & **Warm Charcoal** / **Daylight Crystal** / **Warm Alabaster**, plus optional full-UI **Hacker Green** terminal theme (`palette: "hacker"`, `0 B` overhead when off) and 5 accent tones |
| **Periodic Model Picker** | `Ch8` | Pure-DOM **2D Flat Periodic Picker** by default (`~160 KB`, `0` resident WebGL2) with optional interactive **3D Keyboard Mode** (`periodicModelPicker: "keyboard3d"`) |
| **Telemetry & 512K Context Vial** | `Ch13` | Live 512K shallow-water context vial, 5-hour + weekly quota depletion forecasts, cache hit rate, and main vs. subagent token attribution |
| **Reasoning Effort & Crystal Bar** | `Ch14` | Starfield effort slider inside the model menu; transforms into a cut-crystal bar on Orchestrator and displays the live invoked sub-model badge |
| **Thought & Title Translator** | `Ch5` | Zero-config machine translation or OpenAI-compatible streaming (`Immersive` / `Stacked Bilingual`), OS proxy auto-detect, HTTP/SOCKS5, and **1-Click Diagnose** |
| **Omni Viewer & Inline Diff** | `Ch2` / `Ch6` | Stock-first side-pane browser + `127.0.0.1` `206 Range` streaming viewer (video, audio, SVG, HTML sandbox, PDF, CSV/JSONL, fonts) and inline git diff previews |
| **Workbench & Slash Commands** | `Ch15` / `Ch16` | Sticky code headers, manual fold (`>= 48` lines), rail prompt outline, `Alt+Up`/`Alt+Down` turn jump, right-click `/btw`, `/compact`, `/plan`, `/learn`, `/grill-me` |
| **Sidebar Studio & Partitions** | `Ch3` / `Ch17` | Dedicated **Chat Mode (Beta)** (`sidebarStudio`) with isolated project permissions + opt-in 3-level **Project Partitions** (`0 B` when off) |
| **Custom Wallpaper (Beta) & Companions** | `Ch7` / `Ch10` | Read-only local images & MP4/WebM with `convOverlay` scrim slider (`0fps` hidden) + optional stackable pixel companions (`mascot: "off"` by default, `0 B` when off) |

### Visual Overview

<details>
<summary><strong>Screenshots & Theme Palette Matrix (click to expand)</strong></summary>

#### 1. Four Themes
<p align="center">
  <img src="assets/screenshots/palettes.webp" width="100%" alt="Four dark and daylight themes" />
</p>

| Theme Preset | Config Key | Sidebar | Canvas | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian Dark** *(Default)* | `palette: "obsidian"` | `#09090B` | `#0E0E11` | Clean neutral dark slate tuned for high-contrast code reading |
| **Hacker Green** *(Terminal Theme)* | `palette: "hacker"` | `#040806` | `#070E0A` | Full-UI phosphor green palette, CRT scanlines, TTY headers & Doom ASCII banner |
| **Warm Charcoal** | `palette: "warm"` | `#10100F` | `#141413` | Warm charcoal dark palette with reduced blue-light glare |
| **Daylight Crystal** | `lightPreset: "crystal"` | `#E8EEF6` | `#F4F7FB` | Cool slate-blue sidebar paired with a crisp daylight workspace |
| **Warm Alabaster** | `lightPreset: "alabaster"` | `#EBE6DC` | `#F6F4EE` | Warm paper-tinted daylight palette with softer contrast |

#### 2. Context Vial, Effort Slider & Orchestrator Cut Crystal
<p align="center">
  <img src="assets/screenshots/optics.webp" width="100%" alt="512K context vial, reasoning effort slider and Orchestrator cut crystal" />
</p>

#### 3. Pixel Companions & 4. Chat Mode (Beta)
<p align="center">
  <img src="assets/screenshots/companions.webp" width="100%" alt="Pixel companions tower and rainbow easter egg" />
</p>
<p align="center">
  <img src="assets/screenshots/chat-mode.webp" width="100%" alt="Chat Mode (Beta)" />
</p>

</details>

<details>
<summary><strong>Deep Technical Details: 300Hz Pipeline, Security Isolation & LZSS Microkernel (click to expand)</strong></summary>

**Koda UI (`v1.0.13`)** delivers optical themes, terminal overlay styling, workbench enhancements, a side-pane streaming file viewer, live quota telemetry, chain-of-thought translation, and static/video wallpapers (Beta) without altering host business logic or conflicting with external plugins:

- **Wave P3 300Hz Zero-Degradation Pipeline**: Eliminates interactive layout thrashing via scoped `WeakMap` visibility caching and `ResizeObserver` (`92.7 -> 300.0 fps` mouse sweep), expands top-level `:is()` selectors at load time (`230 -> 0` `universal-via-:is`), renders streaming text with `CSS.highlights` 5-step ink fade-in (zero wrapper nodes), uses linear-light `lmix()` + 3-channel TPDF shader dithering, and drops to `0fps` idle sleep `1.2s` after activity ends.
- **Defense-in-Depth Isolation**: Enforces top-level main-frame verification on privileged `__agPrism*` CDP bindings; enforces fail-closed `Host`, `Origin`/`Sec-Fetch-Site`, UNC/NT device-path blocking, `realpath` credential guards, and pre-write SHA-256 verification on updates; enforces Git repo boundaries on Inline Diff RPC; and isolates local HTML previews with per-directory `HMAC-SHA256` tokens and restricted `sandbox` attributes.
- **Zero-`eval` LZSS & Sub-10ms Sync**: Splits runtime into `ui-runtime.js` + 6 focused controllers compiled with synchronous UTF-16 LZSS, sharded `.bundle-cache/` disk caching (`~26 ms` cold start), **47** settings in `PRISM_SETTINGS_SCHEMA` (**56** `CONFIG_SCHEMA` keys, **54** defaults in `DEFAULT_CONFIG`), and `< 10 ms` single-flight incremental `refreshConfig` broadcast.

</details>

---

## Quick Start

> [!IMPORTANT]
> **Run the installer or terminal commands yourself — do NOT ask the host AI agent inside Antigravity to install or restart itself.**
> Mid-conversation restarts or installer runs triggered by the host AI agent can drop the active session or `--remote-debugging-port=0` bridge.

### Option A: Standalone GUI / Portable Installers
Download from [**GitHub Releases**](https://github.com/efracode/KodaUI/releases):

1. **Windows (`x64`)**: Run [**`efra-harness-installer.exe`**](https://github.com/efracode/KodaUI/releases/latest/download/efra-harness-installer.exe). Zero external runtime dependencies; deploys to `~/.gemini/config/plugins/koda-ui`, starts the daemon immediately, and supports one-click clean uninstall.
2. **macOS (`Apple Silicon & Intel Universal`)**: Mount [**`EFRA-HARNESS-macOS-universal.dmg`**](https://github.com/efracode/KodaUI/releases/latest/download/EFRA-HARNESS-macOS-universal.dmg), drag `Koda UI.app` to `/Applications`, and launch once (if blocked by Gatekeeper, run `xattr -cr "/Applications/Koda UI.app"`).
3. **Linux (`Portable Archive`)**: Extract [**`efra-harness-linux-portable.tar.gz`**](https://github.com/efracode/KodaUI/releases/latest/download/efra-harness-linux-portable.tar.gz) and run `./install.sh` (requires Node.js >= 22; `./uninstall.sh` removes cleanly).

### Option B: Node CLI / Source Deployment (Zero `.exe`, Recommended for Strict AV & Developers)
Requires **Node.js >= 22.0.0**:

```bash
git clone https://github.com/efracode/KodaUI.git
cd KodaUI

# 1. Full local plugin deployment (syncs all modules and starts the persistent daemon)
npm run install:plugin

# 2. Verify installation health, background daemon, and on-demand modules
node tools/install-plugin.cjs --status
```

On Windows PowerShell, you can also run `.\scripts\win\setup-efra-harness.ps1`. Then open **Koda UI Dock** (top-right prism icon) or **Settings -> Appearance -> Koda UI** in Antigravity.

### Deployment & Thought Translator Checklist
- **Do NOT use `npm run inject` as an installer**: `npm run inject` only performs a temporary one-shot injection without installing into `~/.gemini/config/plugins/koda-ui` or starting the persistent daemon.
- **Verify `--status`**: Confirm `installed: true`, `daemonAlive: true`, `hasThoughtTranslator: true`, and `hasWallpaperChannel: true`.
- **Thought Translator (`thoughtTranslate: "off"` by default)**: Enable **Machine Translation** or **AI Streaming** under **Koda UI Dock -> AI**, and use **1-Click Diagnose** at the top of the Thought Translator card to verify proxy/bridge health.

---

## Development & Verification

| Command | Purpose |
| :--- | :--- |
| `npm run test:gates` | Run architectural, bundle-budget, security red-team, i18n, and version gates |
| `npm run version:check` | Verify all static version anchors against `package.json#version` + `CHANGELOG.md` |
| `npm test` | Run full zero-dependency security, bundle, and regression test suite |
| `npm run archive:conversations` | Inspect conversation DB bloat and safely archive old subagent sessions offline |
| `npm run build:installer` | Build standalone Windows installer (`dist/efra-harness-installer.exe`) |
| `npm run build:macos` | Build standalone macOS Universal bundle (`EFRA-HARNESS-macOS-universal.dmg`) |

<details>
<summary><strong>Repository Layout (click to expand)</strong></summary>

```text
KodaUI/
├── plugin.json                         # Antigravity native plugin manifest (koda-ui@1.1.0)
├── LICENSE / NOTICE / CITATION.cff     # GPL-3.0-only license, Section 7 attribution & citation metadata
├── THIRD_PARTY_NOTICES.md              # Preserved copyright & license notices for MIT upstreams
├── assets/                             # Vector logo & documentation screenshots
├── docs/                               # README.zh-CN.md, ROADMAP.md, host-compat/matrix.md, CODE_SIGNING_POLICY.md, CONTRIBUTORS.md, adr/
├── .github/                            # ARCHITECTURE.md, CONTRIBUTING.md, AI_POLICY.md, SECURITY.md, workflows & templates
├── cdp.js / inject.js / remove.js      # Zero-eval LZSS compiler, sharded disk cache & attach/removal
├── style.css                           # Four themes, Hacker-Green terminal overlay, Smoked Obsidian & workbench styles
├── i18n-locales.js / i18n-core.js      # 9-language localization tables (zh-CN/zh-TW/en/ja/ko/es/fr/de/tr)
├── ui-runtime.js                       # Frontend microkernel: fast config sync & lifecycle orchestration
├── src/                                # Layered core (L0-L3): config / utils / cdp / compat / compiler / channels / security / runtime / platform / daemon
├── sidecars/daemon/                    # Persistent local daemon (settings, metrics, archive, thought, omni, inline-diff, wallpaper, partitions)
├── vendor/                             # 17 on-demand channels (pulse-dashboard, effort-slider, thought-translator, inline-diff, wallpaper, omni-viewer, sidebar-studio, host-i18n, periodic-picker, clawd-mascot, prompt-suggester, project-partitions)
└── installer/ & tools/                 # Windows (C#) / macOS (Swift) / Linux installers & CLI tooling
```

</details>

---

## Security & Code Signing

- **Security Policy & Threat Model**: See [`.github/SECURITY.md`](./.github/SECURITY.md) for loopback isolation, CDP frame checks, SSRF/symlink defenses, config-export secret/URL redaction, and private vulnerability reporting.
- **Brand & Upstream Copyright Integrity**: Core EFRA identity assets (`assets/logo.svg`, `assets/brand-mark-svg.js`, `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`) are protected by SHA-256 gates (`npm run test:gates`), [`.github/CODEOWNERS`](./.github/CODEOWNERS), [`AGENTS.md`](./AGENTS.md), and [`.github/copilot-instructions.md`](./.github/copilot-instructions.md).
- **Code Signing & Checksums**: Windows two-step SignPath signing (`obsidian-prism-watcher.exe` + `efra-harness-installer.exe`) and `SHA256SUMS.txt` verification steps are documented in [`docs/CODE_SIGNING_POLICY.md`](./docs/CODE_SIGNING_POLICY.md).

---

## License, Attribution & Citation

**Koda UI** (`Copyright (C) 2026 EFRA`) is licensed under **[GNU General Public License v3.0 only (`GPL-3.0-only`)](./LICENSE)** with mandatory Section 7 attribution terms in **[`NOTICE`](./NOTICE)**.

- **Downstream Forks**: Any derivative plugin, theme bundle, or installer must remain **`GPL-3.0`** with full source disclosed, retain [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE), and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md), credit **EFRA** (`https://github.com/efracode/KodaUI`) and upstream **RMvdesi / Obsidian Prism** (`https://github.com/RMvdesi/obsidian-prism`), and clearly mark modifications.
- **Upstream & Maintainer Credits**: Based on **[RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)** (`Copyright (C) 2026 RMvdesi`, `GPL-3.0-only`) and absorbed MIT components in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md); Koda UI maintainers and future contributors are tracked in [`docs/CONTRIBUTORS.md`](./docs/CONTRIBUTORS.md).

<details>
<summary><strong>Upstream Codebase &amp; Absorbed Open-Source Credits (click to expand)</strong></summary>

1. **[RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)** — `GPL-3.0-only`, `Copyright (C) 2026 RMvdesi` (upstream microkernel runtime, 17-channel architecture, loopback daemon & installer foundation).
2. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — `MIT License`, `Copyright (c) 2026 0DNANCY`
3. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** — `MIT License`, `Copyright (c) 2026 AG Pulse contributors`
4. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — `MIT License`, `Copyright (c) 2026 月上寒 (LLYSH-HANNARI)`
5. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** — `MIT License`, `Copyright (c) 2026 Antigravity Chinese Localization Contributors`
6. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** — UI/UX design inspiration
7. **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** — Effort slider inspiration
8. **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** — Performance slider inspiration
9. **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** — Mascot micro-ecology inspiration
10. **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)** — `MIT License`, `Copyright (c) 2026 chimney (@wp3171216237)`

</details>

```bibtex
@software{koda_ui_2026,
  author       = {EFRA},
  title        = {{Koda UI: Optical Themes, Terminal Overlay, 512K Telemetry Vial & Effort Harness for Antigravity}},
  year         = {2026},
  version      = {1.1.0},
  license      = {GPL-3.0-only},
  url          = {https://github.com/efracode/KodaUI}
}
```
