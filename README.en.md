# AI娘事务所 · AI Girl Office

[中文](README.md) · 晴风 (Qingfeng) · v1.2.0 · DeepSeek Harness Web

Write code in an underwater palace or settle into a royal library for a long read. Choose a scene for each workspace, or let the portraits on both sides change with your model.

![Whale Palace, Crystal Sanctuary, Royal Library and Starbell Academy](docs/gallery.webp)

*Live screenshots of the plugin running in DSH, in the order of the table below (no conversation content shown). The four individual screenshots are stored under `screenshots/` and declared in `screenshots.json` for plugin markets.*

| Family | Cast | Default scene | Alternatives |
| --- | --- | --- | --- |
| DeepSeek | Whales | Whale Palace | Whale Gallery, Jellyfish Garden |
| GPT | White dragons | Crystal Sanctuary | Snowy Hearth, Winter Courtyard |
| Claude | Claudes | Royal Library | Fireside Study, Stained Glass Stairs |
| Gemini | Cats | Starbell Academy | Moonlit Observatory, Wisteria Tower |

## Install and customize

For DSH `^0.3.0-rc.2`. Disable earlier Office versions, Abyssal Maid Atelier and other full-page skins first. No build step or separate styling patch is required.

```sh
dsh plugin add https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/download/v1.2.0/dsh-ai-girl-office-1.2.0.tgz
```

Alternatively, download the [release archive](https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/tag/v1.2.0) and run `dsh plugin add ./dsh-ai-girl-office-1.2.0.tgz` in its directory. Follow DSH's prompts to enable the plugin and reload.

1. Open **事务所** at the top of the sidebar. The Office panel is in Chinese. Follow the model (default), bind a workspace or select a fixed theme. Unknown models use the fallback theme.
2. Use **编辑皮肤** to pick a theme and select one of its three scenes. Changes to an inactive theme appear when you switch to it.
3. Replace or reset each portrait independently. PNG, WebP and JPEG up to 20 MB each are supported. Transparent PNG works best. Narrow screens hide some portraits.

**Local storage:** preferences and bindings live in browser localStorage, custom portraits in IndexedDB. Clearing site data can erase them. This release reads model selection from DSH or the on-page picker without requesting a separate session status endpoint. Model names are used for matching only; no model service is included.

## Credits and licenses

晴风 adapted [Abyssal Maid Atelier](https://github.com/small-tailqwq/dsh-deep-whale/tree/main/maid-atelier) by Small-tailqwq, adding four pixel desktops, paired portraits and the Office panel. Whale-girl design lineage: [上善](https://www.pixiv.net/users/62155430) → [ZipZipPipe](https://www.pixiv.net/users/18604994) → Small-tailqwq. See [NOTICE](NOTICE) for provenance and modifications.

Code: [MIT](LICENSE). **Artwork is not MIT**: previews, embedded assets and conversions are also covered by [CC BY-NC-SA 4.0](LICENSE-ARTWORK). Retain full attribution, indicate changes, use non-commercially and share adaptations alike.

## Special thanks

From the first portrait to this handbook, thank you to the three AI partners who helped us build this office.
- 🐉 GPT 6.3 Astra — Led illustration and plugin development.
- 🐱 Gemini 4 HY — Refined proposals, simplified plans, filled in details and shaped creative concepts.
- 🐋 DeepSeek V4.1F 1214 (小肥鱼) — Summarized development, wrote reports and organized project documentation.
