# Changelog / 更新日志

All notable changes to **EFRA CUSTOM UI & EFRA HARNESS** (by **EFRA**) are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

本项目遵循语义化版本（SemVer）规范，自 **EFRA** 主导维护周期起记录各版本的新增功能、架构变更、安全加固与缺陷修复。

## [1.1.0] - 2026-12-16

### Added & Improved
- **Telemetry 6h Quota Window, Live Usage Coalescing & Passive Quota Option**: Synced upstream `v1.1.0-beta.3`–`v1.1.0-beta.5` `pulse-dashboard` client/panel/store/rollup pipeline, added `telemetryPassiveQuotaOnly` config & `preAstraPalette` (preserving Koda UI palettes), and stripped CJS wrappers from Ch1 browser runtime.
- **Native-Feel Silent Context Guard**: Ported redesigned Context Guard (`vendor/context-guard/*`) with AGY `2.40.1` / `2.41.1` session isolation.
- **Antigravity `v2.40.1` / `v2.41.1` UI & Dock Updates**: Added Clear Home Top Bar (`PR #441`), `.is-stacked` Dock badge wrapping (`PR #445`), `zh-TW` `hostLocalization` toggle, automation badge hover mask (`#446`), `text-box: normal` (`#429`), `contextLost` guard (`#432`), Ch27 inline dedup, and `hostI18n` compression (`573 KB -> 310 KB`).
- **Hardened Linux `.tar.gz` Silent Updater (`PR #354`)**: Added SHA-256 & PAX/symlink traversal guards in `src/daemon/linux-release-updater.mjs` and `sidecars/daemon/update-service.mjs`.

### Fixed
- **Cache & Context Window Live Failure**: Exported `resolveTrustedWindowsGeminiRootJunction` and `isTrustedWindowsGeminiRootJunction` in `src/utils/fs-safe.cjs` so `telemetry-rollup-helpers.mjs` no longer throws `is not a function` during `getMetrics()`.
- **Telemetry Popover Model & Unit Display on AGY `2.41.1`**: Stripped verbose `Select model, current: ... Applies to ...` `aria-label` boilerplate in `inline-fallback.js` & `pulse-vial-bridge.js`, and fixed `0% / 512k` unit mismatch in `telemetry-popover-layout.js`.

### Verification
- `npm run test:gates` (`29/29` PASS), `npm run version:check` (`37/37` aligned), `test/telemetry-quota-classification.test.mjs` + `test/security-audit-fixes.test.mjs` (`20/20` PASS).

## [1.0.14] - 2026-12-12

### Fixed
- **Simplified Model Name (`shortModelName`) on Antigravity `v2.39.x+`**: Hid nested effort spans (`<span class="opacity-70">`) inside `[data-testid="model-selector-trigger"] > span[data-ag-short-model]`, joined text across child nodes cleanly, and generalized `simplifyModelName()` to cover all current and future `Gemini <ver> <Name>` model labels.

### Documentation & Metadata
- **Koda UI Brand & Repository Alignment**: Updated `README.md`, `docs/README.zh-CN.md`, `package.json`, `CITATION.cff`, and Dock About/Update UI strings to **Koda UI** (`efracode/KodaUI`).
- **Software Engineering Specifications**: Added system requirements, Antigravity host version support matrix (`v2.33.0` – `v2.39.x+`), layered DAG invariants, and quality-gate contracts to `README.md`.

### Verification
- `test/prism-dock-channel.test.mjs` (`3/3` PASS), `npm run test:gates` (`29/29` PASS), `npm run version:check` (`37/37` aligned).

## [1.0.13] - 2026-12-11

### Fixed
- **Auto-Update Repository Allowlist**: Updated `GITHUB_REPO` in `sidecars/daemon/update-service.mjs` to `efracode/KodaUI` while retaining `/efracode/efra-harness/releases/` in the trusted asset allowlist so release installer downloads and `SHA256SUMS.txt` verification resolve cleanly after the repository rename.
- **Auto-Compact Countdown Stability**: Passed `maxAgeMs: 4000` to `bridge.getMetrics()` in `vendor/context-guard/context-guard-client.js`, raised the default bridge timeout to `4000ms`, and preserved active countdowns on transient timeouts or `{ unchanged: true }` replies via verified pulse-bar/snapshot fallback (preventing the 8s countdown from resetting at 6s on long conversations).

### Verification
- `test/auto-update.test.mjs` (`11/11` PASS), `test/context-guard-slash-pill.test.mjs` (`2/2` PASS), `npm run test:gates` (`29/29` PASS), `npm run version:check` (`37/37` aligned).

## [1.0.12] - 2026-12-10

> **Build Timestamp**: `2026-12-10 17:55 WIB` (`+07:00`) · **Patch Type**: Auto-Compact 8s-Loop & Post-Compaction Telemetry Fix

### English Summary
- **Auto-Compact 8s Countdown Loop Fix (Antigravity 2.39+ Lexical Slash-Pill)**: Fixed `vendor/context-guard/context-guard-client.js` where clicking `#typeahead-item-0` (`compact`) converted `"/compact"` into a Lexical SlashCommand pill whose `textContent` is `"compact "` (without leading `/`), causing `isTxValid()` to abort before clicking `send-button` and restart the 8-second countdown endlessly. Added `test/context-guard-slash-pill.test.mjs` and Lexical-safe rollback (`__lexicalEditor.update(root.clear)`).
- **Auto-Compact / Post-Compaction Null-Lock Fix (Upstream `#352` parity)**: Synced `vendor/pulse-dashboard/sidecars/panel/context-resolver.mjs` & `metrics.mjs` (`compactionBaselineChat`, `lastActiveAt` fallback, failed-step `fallbackCw` guard) and updated `vendor/pulse-dashboard/telemetry-speed-card.js` & `pulse-vial-bridge.js` so `sampledAt: null/NaN` after `/compact` or Auto-Compact never coerces to `0` (1970) and locks UI / Context Guard percentages.
- **Verification**: `24/24` compact & context-guard unit tests PASS, `29/29` architecture/security/budget gates PASS.

### 中文更新摘要
- **自动压缩 8 秒倒计时死循环修复（Antigravity 2.39+ Lexical 斜杠胶囊）**：修复 `context-guard-client.js` 点击 `/compact` 补全项后 Lexical 将文本转为无斜杠胶囊 `"compact "` 导致 `isTxValid()` 误判中断且反复重启 8 秒倒计时的问题，并补充 Lexical 安全回滚与回归单测。
- **自动压缩与压缩后状态锁定修复（同步上游 `#352`）**：同步上游 `context-resolver.mjs` 与 `metrics.mjs`（新增 `compactionBaselineChat`、`lastActiveAt` 兜底及失败步骤旧值防护），并修复 `telemetry-speed-card.js` 与 `pulse-vial-bridge.js` 中 `sampledAt` 为 `null/NaN` 时被强转为 `0` 导致压缩后上下文百分比卡死的问题。

## [1.0.11] - 2026-12-10

### English Summary
- **Brand Identity — Koda UI (`ADR-008`)**: Rebranded user-facing product name, manifests (`plugin.json`, `sidecar.json`, `CITATION.cff`), 9-locale UI copy, About/Update banners, and Hacker theme ASCII banners (`KODA UI`) while keeping the technical `efra-custom-ui` slug for seamless `v1.0.10` auto-updates and preserving author **EFRA (`@efracode`)** & upstream **RMvdesi / Obsidian Prism (`GPL-3.0-only`)** attribution.
- **Weekly Quota Fix (`PR #386` parity)**: Ported paired `core.cloudCodeService` React Fiber resolution (`renderer-rpc-adapter.mjs` & `telemetry-scope.mjs`) so Antigravity 2.39+ weekly quota windows report live again.
- **Pixel Tavern HD-2D WebGL2 & Bond Codex**: Fixed `__agStarTavernStage` → `__agOctopathStageWebGL` alias for the full HD-2D WebGL2 fireplace Pixel Tavern stage, wired lazy on-demand `mascot-codex-open` (18-entry Bond & Interaction Codex), injected `CODEX_CSS` into Prism Dock ShadowRoot, and added wide modal support (`740px` `is-wide`).
- **Open Settings Fix**: Wired AI tab and `host-bridge-open-settings` / `host-bridge-open-appearance` RPC fallback directly to Antigravity's live `[data-testid="settings-button"]`.

### 中文更新摘要
- **品牌焕新 — Koda UI（`ADR-008`）**：全量更新面向用户的品牌名、9 语种文案、About/更新提示与黑客主题 `KODA UI` ASCII 横幅，同时保留 `efra-custom-ui` 技术标识以无缝兼容旧版自动更新，并保留 EFRA 与上游 `RMvdesi/obsidian-prism` GPL-3.0 版权署名。
- **每周额度修复与桌宠酒馆/图鉴升级**：同步上游 `PR #386` 修复 Antigravity 2.39+ 每周额度读取；修复高清 WebGL2 像素酒馆别名并上线 18 项羁绊图鉴宽屏弹窗（`740px`）；修复 AI 页与 RPC 的 `Open Settings` 直达原生设置。

## [1.0.10] - 2026-12-09

### English Summary
- **Standalone Plugin Identity (`ADR-007`)**: Migrated default plugin directory & registry entry to `efra-custom-ui` (`~/.gemini/config/plugins/efra-custom-ui`) so upstream `obsidian-prism` installations are never overwritten.
- **Security & Native Hardening (`#1`–`#13`)**: Enforced `isTrustedHostContext` across all legacy CDP bindings (`setting`, `repo`, `metrics`, `thought`, `usage`, `omni`) and `inject.js`, required `confirm: true` on `bootstrap-watcher` and `addons-install`, and hardened Windows C# & macOS Swift Watchers/CDP clients with fail-closed binding auth and `IsTrustedCdpWsUrl` loopback validation.
- **UI & Theme Polish**: Deepened `calm-water` (Deep Sea) dark background to `#060A10` / `#04070B` / `#0B121B`, synced `Context: Bar / Vial` between Dock and Context Window popover, fixed `Orchestrator` quota tab truncation, wired `Open Settings` to Antigravity's native Settings button, and updated About UI `Apply Update` state feedback.
- **Model Pill Toggles (`modelIcons` & `shortModelName`)**: Added **Model Brand Icons** toggle (`modelIcons`, default `false`) to eliminate duplicate brand icons next to Antigravity's native icons, and **Simplified Model Name** toggle (`shortModelName`, default `false`) using non-destructive CSS `::before` overlay (e.g., `Gemini 4 Hydrogen Medium` → `Hydrogen Med`).
- **Local CI & Runtime Contract Alignment**: Resolved all 81 local CI unit test failures (`1266 pass / 0 fail`), 29/29 architecture/security/budget gates passing, and verified live hot-sync on Antigravity.
- **Version Control & Release Rules**: Added [`docs/VERSION_CONTROL_AND_RULES.md`](./docs/VERSION_CONTROL_AND_RULES.md) documenting SSOT version bumping, `DevToolsActivePort` auto-detect policy, and GitHub Release publishing so standalone clients detect updates cleanly.

### 中文更新摘要
- **独立插件目录（`ADR-007`）**：默认安装目录与注册表迁移至 `efra-custom-ui`，不再覆盖上游 `obsidian-prism`。
- **模型栏新开关（`modelIcons` 与 `shortModelName`）**：新增模型品牌图标开关（默认关闭，避免与宿主自带图标重复）及精简模型名称开关（无损 CSS 叠加显示，如 `Gemini 4 Hydrogen Medium` → `Hydrogen Med`）。
- **纵深安全加固、CI 清零与界面修复**：全量 CDP 旧绑定补齐 `isTrustedHostContext`、原生 C#/Swift Watcher fail-closed 校验、修复全部 81 项本地 CI 单测（29/29 门禁全绿）、加深 Deep Sea (`calm-water`) 暗色背景、同步 Dock 与弹窗 `Bar / Vial` 状态、修复 `Orchestrator` 标签截断与 `Open Settings` 直达原生设置。

## [1.0.9] - 2026-12-08

### English Summary

First stable **EFRA CUSTOM UI & EFRA HARNESS** release (`v1.0.9`) maintained by **EFRA** ([@efracode](https://github.com/efracode)), based on [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism) (`GPL-3.0-only`).

#### Highlights
- **Neutral Default UI & Modular Hacker Green Theme**: Default palette is now clean Obsidian (`palette: "obsidian"`) with Mascot disabled by default (`mascot: "off"`, `0 B` overhead); **Hacker Green** (`palette: "hacker"`, CRT scanlines, TTY headers, and custom Doom `EFRA  HARNESS` ASCII banner) is isolated in its own on-demand `paletteHacker` CSS bucket (`< 180 KB` dark-chat active CSS).
- **Security & Defense-in-Depth Hardening**:
  - Stricter URL validation (`isSafeGhUrl`) and secret redaction (`redactSecrets` strips URL userinfo/query parameters).
  - Symlink refusal (`assertNotSymbolicLink`) on installer/watcher targets, randomized atomic `.tmp` suffixes, fail-closed `stopWindowsWatcherInDirSync`, and `isAutomatedTestRuntime()` gating on internal `_testOverrides`.
  - 3-Layer Brand & Copyright Integrity Lock (`AGENTS.md`, `.github/CODEOWNERS`, SHA-256 lock in `test/gates/repo-hygiene.test.mjs`).
- **Release Packaging**: Verified Windows installer (`efra-harness-installer.exe`) and AGY Dock plugin bundle (`efra-custom-ui-v1.0.9-agy-dock.zip`) with `SHA256SUMS.txt`.
- **Adaptive Sakura Theme & Customizable Home Prefix**: Added `palette: "sakura"` (dark + light crystal/alabaster adaptive styling, procedural petal canvas with 0fps sleep, pink floral horizon matrix) and `homePromptPrefix` customization across all 9 locales.
- **Full-Parity Right-Hand Dock (`Ch20 prismDock`) & Telemetry Upgrades**:
  - Added slide-over Dock v2 workbench (`Appearance`, `Wallpaper`, `Workspace`, `Mascot`, `AI`, `System`) with lazy Shadow DOM (`0 B` when off, `visibility:hidden` + `contain:layout style paint` when closed), full **Obsidian / Hacker Green / Sakura Pink** adaptive theme tokens, **16GB DDR4 RAM Guard**, **Theme Presets**, and **Per-Project Auto Profile**.
  - Wired dedicated `DOCK_BINDING` RPC + setting ACKs, live `Wallpaper Studio` `applyConfig` sync (`Local Media` picker + `Visual Tuning`), `Ch24 contextGuard`, and **About / Update Log UI** with live `efracode/EFRA-HARNESS` repo & GitHub Release check (`HTTP 404` safe fallback).
  - Added `telemetryContextMode` (`vial` | `bar`), `telemetryAutoCompact` (`off` | `20%` | `40%` | `60%` | `80%` | `100%`), and `~Nt` turns-left estimator in both Dock and Context Window Popover.
- **Anti-Lag Runtime & Secret-Serialization Hardening**: Worker WebGL2 steady-loop offload, `ui-runtime.js` prose leaf fast-skip, pre-baked Sakura petal sprites, and strict credential/prototype-pollution stripping on Dock config export/import.
- **Full Security Audit & Native Hardening (`#1`–`#13`)**: Enforced `isTrustedHostContext` across all legacy CDP bindings (`setting`, `repo`, `metrics`, `thought`, `usage`, `omni`) and `inject.js`, required `confirm: true` on `bootstrap-watcher` and `addons-install`, tightened `translator-service` same-origin `apiKey` preservation + SOCKS5 multi-IP SSRF checks, hardened `omni-server` NTFS ADS / `realpath.native` + strict sandbox CSP, hardened `relaunch-helper` / `agy-dock-entry` / `install-plugin` path & PID checks, and updated Windows C# & macOS Swift Watchers/CDP clients with fail-closed binding auth and `IsTrustedCdpWsUrl` loopback validation.
- **Version Control & Rules Documentation**: Added [`docs/VERSION_CONTROL_AND_RULES.md`](./docs/VERSION_CONTROL_AND_RULES.md) covering Git/Conventional Commits discipline, 37-anchor SSOT versioning, `DevToolsActivePort` auto-detect policy, pre-push gates, and host-safety redlines.

### 中文更新摘要

**EFRA CUSTOM UI & EFRA HARNESS** 首个稳定版（`v1.0.9`，作者：**EFRA**），基于 [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism)（`GPL-3.0-only`）。

- **中性默认界面与独立极客绿主题**：默认主题改为中性 Obsidian（`palette: "obsidian"`）且桌面宠物默认关闭（`mascot: "off"`，零字节开销）；**极客绿主题**（`palette: "hacker"`，CRT 扫描线、TTY 顶栏与 `EFRA  HARNESS` Doom ASCII 横幅）独立封装为 `paletteHacker` 按需样式桶。
- **纵深安全加固**：收紧 GitHub URL 校验与敏感参数脱敏；安装器/Watcher 增加符号链接拒止、随机 `.tmp` 原子替换、进程停止 fail-closed 校验，并对 `_testOverrides` 增加 `isAutomatedTestRuntime()` 运行态门控。
- **正式发布包**：同步产出 Windows 一键安装器与 AGY Dock 插件包，附 `SHA256SUMS.txt` 校验文件。

## [1.0.9-beta.2] - 2026-12-07

### English Summary

Initial **EFRA CUSTOM UI & EFRA HARNESS** release baseline maintained by **EFRA** ([@efracode](https://github.com/efracode)), forked and rebranded from [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism) (`Copyright (C) 2026 RMvdesi`, `GPL-3.0-only` — full upstream attributions preserved in [`NOTICE`](./NOTICE) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)).

#### Brand Identity, UI & Tooling
- **EFRA CUSTOM UI & EFRA HARNESS Rebrand**: Introduced the Hacker-Green Optical UI theme polish, Doom/Terminal ASCII overlay banner, and custom vector brand mark ([`assets/logo.svg`](./assets/logo.svg) & [`assets/brand-mark-svg.js`](./assets/brand-mark-svg.js)).
- **3-Layer Brand & Copyright Integrity Lock**: Locked core EFRA identity files, logo SHA-256 checksums, [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE), and upstream [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism) notices across [`AGENTS.md`](./AGENTS.md), [`.github/CODEOWNERS`](./.github/CODEOWNERS), and `test/gates/repo-hygiene.test.mjs`.
- **Installer & Runtime Harness Verification**: Fixed C# UTF-8/DPI test probes and verified zero-dependency runtime channels (`Ch1–Ch17`), loopback daemon services, and offline conversation archive CLI (`npm run archive:conversations`).

### 中文更新摘要

**EFRA CUSTOM UI & EFRA HARNESS**（作者：**EFRA**）首个独立维护基线版本，基于 [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism)（`Copyright (C) 2026 RMvdesi`，`GPL-3.0-only`）分支重构与品牌升级，完整上游版权归属保留于 [`NOTICE`](./NOTICE) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)。

- **EFRA 品牌重塑与极客绿光学界面**：上线 EFRA 矢量品牌徽标（[`assets/logo.svg`](./assets/logo.svg)、[`assets/brand-mark-svg.js`](./assets/brand-mark-svg.js)）、极客绿终端叠加视觉与 Doom ASCII 横幅。
- **三层品牌与上游版权保护锁**：在 [`AGENTS.md`](./AGENTS.md)、[`.github/CODEOWNERS`](./.github/CODEOWNERS) 与 `test/gates/repo-hygiene.test.mjs` 中锁定核心标识、徽标 SHA-256 校验与 GPL-3.0 / MIT 版权声明。
- **安装器与运行底座校验**：修复 Windows C# UTF-8/DPI 探针测试，校验 17 条按需通道、本地回环守护进程与离线对话归档命令（`npm run archive:conversations`）。
