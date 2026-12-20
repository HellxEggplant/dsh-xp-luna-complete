# Credits and provenance

This repository is a combined install of two independently authored,
MIT-licensed DeepSeek Harness plugins plus the local old QQ chat window layer.
Neither upstream author is responsible for this merge.

## dsh-xp-luna

- Upstream: <https://github.com/BH8GCJ/dsh-xp-luna>
- Author: BH8GCJ
- Version merged: 1.3.17
- License: MIT — see [LICENSE](LICENSE)
- Upstream copyright line: `Copyright (c) 2026 Raid10awa`

## dsh-xp-pixel-font

- Upstream: <https://github.com/FuKeWang/dsh-xp-pixel-font>
- Author: FuKeWang
- Version merged: 0.1.0
- License: MIT — see [LICENSE-dsh-xp-pixel-font](LICENSE-dsh-xp-pixel-font)

### Font

- Fusion Pixel 12px Proportional
- Copyright (c) 2022 TakWolf <https://takwolf.com>
- SIL Open Font License 1.1 — see [LICENSE-OFL.txt](LICENSE-OFL.txt)

## Changes made by this merge

- Moved the font host routes under the theme's existing `/dsh-xp-luna` prefix.
- Inlined the `@font-face` and `--dsh-font-family-text` rule into the XP Luna
  stylesheet, so the pixel font exists only while the light-mode theme is
  mounted.
- Removed the separate pixel-font Client entry and its `shell.overlay`
  registration.
- Renamed the package to `dsh-xp-luna-complete` and gave it its own loader row
  id (`xp-luna-complete`) so it cannot collide with the upstream plugins.

## Old QQ chat window layer (v1.1.0)

- Original local code written for this profile; no external upstream.
- Adds the old QQ conversation styling (avatars, bubbles, retro composer) and
  its settings page.
- Sound provenance is recorded in [SOUND-CREDITS.md](SOUND-CREDITS.md).
- Its client factory is combined into the same browser module as the XP Luna
  client at v1.1.0.

No other functionality of either upstream plugin was changed.

This project is not affiliated with, endorsed by, or sponsored by Microsoft.
No Microsoft wallpaper or other Microsoft assets are bundled.
