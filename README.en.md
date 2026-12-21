<p align="center">
  <a href="docs/cover.webp">
    <img src="docs/cover.webp" alt="AI Girl Office — DeepSeek Harness Theme Plugin Cover" width="100%" />
  </a>
</p>

# AI Girl Office · AI娘事务所

[中文](README.md) · [Download v1.3.0](https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/tag/v1.3.0) · [Changelog](CHANGELOG.md)

## Overview

AI Girl Office is a pixel-art theme plugin for DeepSeek Harness (DSH), providing six distinct themes, eighteen scene backgrounds, and twelve paired character portraits.

Themes can switch automatically based on the active model, bind to individual workspaces, or stay fixed manually.

Each theme provides its own backgrounds, character portraits, surface textures, and color palette across the chat view, sidebar, composer, settings pages, and right-hand tool workspace.

## Live Previews

Live screenshots captured from v1.3.0 running in DeepSeek Harness. Click any image to view the full-resolution original. The six individual screenshots live under `screenshots/` and are listed in the same order in `screenshots.json` for plugin markets.

<table>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/01-deepseek.webp"><img src="screenshots/01-deepseek.webp" alt="DeepSeek — Deepsea Whale Palace" width="100%" /></a><br />
      <strong>DeepSeek · 深海鲸宫 (Deepsea Whale Palace)</strong>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/02-gemini.webp"><img src="screenshots/02-gemini.webp" alt="Gemini — Starbell Magic Academy" width="100%" /></a><br />
      <strong>Gemini · 星铃魔法学园 (Starbell Magic Academy)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/03-claude.webp"><img src="screenshots/03-claude.webp" alt="Claude — Royal Library" width="100%" /></a><br />
      <strong>Claude · 王家藏书邸 (Royal Library)</strong>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/04-zhipu.webp"><img src="screenshots/04-zhipu.webp" alt="GLM — Silver Headquarters" width="100%" /></a><br />
      <strong>GLM · 银灰总部 (Silver Headquarters)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/05-gpt.webp"><img src="screenshots/05-gpt.webp" alt="GPT — White Dragon Court" width="100%" /></a><br />
      <strong>GPT · 白龙王城 (White Dragon Court)</strong>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/06-muse.webp"><img src="screenshots/06-muse.webp" alt="Muse — Quietwood Treehouse" width="100%" /></a><br />
      <strong>Muse · 静林树屋 (Quietwood Treehouse)</strong>
    </td>
  </tr>
</table>

## Themes and Scenes

| Default Model Family | Character | Theme | Default Scene | Alternative Scenes |
| --- | --- | --- | --- | --- |
| DeepSeek | Xiaofeiyu | 深海鲸宫 (Deepsea Whale Palace) | 深海鲸宫 (Whale Palace) | 鲸影回廊 (Whale Gallery), 水母花园 (Jellyfish Garden) |
| Gemini | Hakimi | 星铃魔法学园 (Starbell Magic Academy) | 星铃魔法学园 (Starbell Academy) | 月下观星台 (Moonlit Observatory), 紫藤钟楼 (Wisteria Tower) |
| Claude | Claude | 王家藏书邸 (Royal Library) | 王家藏书邸 (Royal Library) | 炉火书房 (Fireside Study), 彩窗长阶 (Stained Glass Stairs) |
| Zhipu / GLM | Zhipu | 银灰总部 (Silver Headquarters) | 原景 (Main Hall) | 云际研发廊 (Cloud R&D Corridor), 白花茶叙厅 (White-Blossom Lounge) |
| GPT | White Dragon | 白龙王城 (White Dragon Court) | 日光长廊 (Sunlit Gallery) | 晴雪会客厅 (Snowlight Parlor), 苍穹御苑 (Skyline Garden) |
| Muse | Muse | 静林树屋 (Quietwood Treehouse) | 原景 (Main Study) | 圆窗书房 (Round-Window Study), 树屋露台 (Treehouse Terrace) |

## Key Features

- **Six pixel-art themes** covering DeepSeek, Gemini, Claude, Zhipu / GLM, GPT, and Muse model families.
- **Eighteen scene backgrounds** (three per theme) with independent background selection.
- **Twelve paired character portraits** with automatic narrow-screen hiding and manual toggle.
- **Automatic model detection** that switches themes and portraits with the active model.
- **Custom model mapping** allowing exact model IDs to override default family rules.
- **Workspace theme binding** to assign a dedicated theme per project workspace.
- **Manual theme lock** to keep a chosen theme active regardless of model or workspace.
- **Independent background switching** without leaving automatic theme mode.
- **Custom left/right portrait uploads** with per-side reset.
- **Global UI theming** covering chat, sidebar, composer, Office management panel, and native window controls decoration.
- **Shared settings and control theming** mapped through DSH public design tokens for both native and compatible third-party plugin settings pages.
- **Right-hand tool workspace theming** for toolbars, tabs, file trees, preview panes, and terminal/browser shells while isolating terminal ANSI and code syntax colors.
- **Unified pixel typography** preferring DSH pixel fonts with bundled Fusion Pixel (Simplified Chinese WOFF2) fallback; monospace fonts are preserved for code blocks.
- **Mobile, foldable, and tablet sidebar adaptation** across screen widths and orientations.
- **Local-only storage** for preferences and custom portraits.

## Installation and Upgrade

Compatible with DSH `^0.3.0-rc.2`. Before installing or upgrading, disable earlier versions of AI Girl Office, Abyssal Maid Atelier, or other full-page skins to avoid style conflicts. The release archive bundles all runtime artwork and fonts; no build step is required.

**Install online (recommended):**

```bash
dsh plugin add https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/download/v1.3.0/dsh-ai-girl-office-1.3.0.tgz
```

**Install from a downloaded archive:** download the `.tgz` asset from the [v1.3.0 Release page](https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/tag/v1.3.0), then run in the same directory:

```bash
dsh plugin add ./dsh-ai-girl-office-1.3.0.tgz
```

Enable the plugin as prompted by DSH and reload the window. Expand the left sidebar and click **事务所** at the top to open the Office panel (UI labels in the panel are in Chinese).

## Theme Selection and Model Mapping

| Goal | Configuration |
| --- | --- |
| Switch automatically with the active model | Select **跟随模型** (Follow model). Use **模型映射** (Model mapping) to bind specific model IDs with higher priority than default family rules. |
| Switch automatically per project | Select **跟随工作区** (Follow workspace), click **使用当前工作区** (Use current workspace) or enter a workspace name, and assign a theme. |
| Keep one theme fixed | Click a theme card at the top of the panel to switch to **手动选择** (Manual). |

Unrecognized models and unbound workspaces fall back to the theme configured under **未匹配时使用** (Fallback).

## Backgrounds and Custom Portraits

- **Change background:** In **场景背景**, pick a theme via **编辑皮肤** and select one of its three scene thumbnails. Editing an inactive theme takes effect the next time that theme becomes active.
- **Customize portraits:** In **自定义角色立绘**, choose a theme and upload custom left or right images (PNG, WebP, or JPEG, up to 20 MB each; transparent PNG recommended). Each side can be reset independently.
- **Hide portraits:** Disable **显示双立绘** to show only the background. On narrow viewports, portraits may also hide automatically to preserve chat space.

## Mobile and Tablet Adaptation

v1.3.0 includes responsive sidebar layouts for touch devices:

- **Portrait phones:** themed sidebar backdrop and pixel frame, compact single-row toolbar, reduced non-essential quota readouts on narrow screens, and adjusted overlay stacking.
- **Foldable phones:** dynamic sidebar width detection on orientation change, compact quick-action layout when collapsed in landscape, and icon clipping fixes.
- **Tablets:** distinct handling for docked wide-screen sidebars vs. floating drawers to avoid blocking the chat area with unnecessary backdrops.

> Note: Mobile and foldable layout code is included in this release; some devices and landscape configurations still await additional on-device verification.

## Data and Privacy

- Theme preferences, model mappings, and workspace bindings are stored in browser `localStorage`; custom portraits are stored in `IndexedDB`. Clearing site data will erase these settings and images, so keep backups of custom artwork.
- The plugin reads model selection from DSH state or the on-page model picker solely for theme matching. It does not call extra session status endpoints, inspect conversation content, or provide model services.

## Author and Licenses

Created and maintained by **晴风 (Qingfeng)**, adapted from [Abyssal Maid Atelier](https://github.com/small-tailqwq/dsh-deep-whale/tree/main/maid-atelier) by Small-tailqwq.

Code, artwork, and bundled fonts are licensed separately:

- **Plugin code:** [MIT License](LICENSE).
- **Artwork** (runtime assets, cover image, preview screenshots, and embedded/converted copies): [CC BY-NC-SA 4.0](LICENSE-ARTWORK). Retain attribution, indicate changes, use non-commercially, and share adaptations under the same license.
- **Bundled font** (Fusion Pixel 12px Prop zh_hans): [SIL Open Font License 1.1](LICENSE-FUSION-PIXEL), by TakWolf.

Whale-girl character attribution chain: [上善](https://www.pixiv.net/users/62155430) → [ZipZipPipe](https://www.pixiv.net/users/18604994) → Small-tailqwq. See [NOTICE](NOTICE) for full provenance and modification details.

## Special Thanks

Thanks to the AI collaborators who contributed to development and documentation:

- **GPT-6.3-Astra** — Core artwork and plugin development.
- **Gemini 4 Hydrogen** — Proposal refinement, architecture optimization, and detail polish.
- **DeepSeek V4.1 Flash 1214** — Development summaries, technical reports, and documentation.
