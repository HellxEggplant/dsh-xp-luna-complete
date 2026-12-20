# dsh-xp-luna-complete

A Windows XP Luna theme for DeepSeek Harness with the **Fusion Pixel 12px
Proportional** font included — one install instead of two.

This is a community merge of two MIT-licensed plugins:

- [`BH8GCJ/dsh-xp-luna`](https://github.com/BH8GCJ/dsh-xp-luna) 1.3.17 — the
  Windows XP Luna theme, settings page, wallpaper handling and window material.
- [`FuKeWang/dsh-xp-pixel-font`](https://github.com/FuKeWang/dsh-xp-pixel-font)
  0.1.0 — the bundled 12px pixel font that applies while the XP Luna theme is
  mounted.

See [CREDITS.md](CREDITS.md) for the full provenance and license notes. This is
an independent community project and is not affiliated with Microsoft.

## What it does

- The blue Luna taskbar sidebar, glossy titlebar, beige XP work surfaces and
  glass conversation window from `dsh-xp-luna`.
- The **XP Luna theme** settings page: import a local wallpaper, and adjust the
  window opacity / blur.
- **Fusion Pixel 12px Proportional** (SIL OFL 1.1) applied only while the
  light-mode XP Luna theme is active. Switching to dark mode or turning the
  theme off restores the host's normal fonts.
- No wallpaper is bundled. Wallpapers are imported locally from the settings
  page and never leave the machine.

## Requirements

- DeepSeek Harness `>=0.3.0-rc.1 <0.4.0-0` (verified on `0.3.0-rc.4`).
- Light mode. The theme removes itself when the host is in dark mode.

## Install

### From npm / the plugin market

Once listed, install **XP Luna 完整版（主题 + 点阵字体）** from the plugin
market's Themes tab.

### From GitHub

```sh
dsh plugin --profile desktop add github:HellxEggplant/dsh-xp-luna-complete
```

On the Desktop app, quit it completely first: the desktop profile belongs to
the app.

Then switch **Settings → General → Appearance** to **Light** (or **Light** in
the Appearance section) so the theme can mount.

### After installing

Open **Settings → XP Luna 主题** to import a wallpaper and tune the window
material. The pixel font is part of the same stylesheet, so there is no separate
plugin, switch, or setting for it.

To go back, disable or uninstall this bundle and re-enable the original
`dsh-xp-luna` / `dsh-xp-pixel-font` plugins if you still have them installed.

## What changed from upstream

- The `dsh-xp-pixel-font` host font route lives at
  `/dsh-xp-luna/font.woff2` (and its OFL license at
  `/dsh-xp-luna/font-license`).
- Its `@font-face` and `--dsh-font-family-text` rule now live inside the XP
  Luna stylesheet and are therefore mounted and removed with the theme.
- The separate client module and `shell.overlay` registration from
  `dsh-xp-pixel-font` are gone.
- Neither the theme's token layer nor its settings behavior was changed.

## Credits

- Windows XP Luna theme, settings, wallpaper routes: **BH8GCJ** —
  [dsh-xp-luna](https://github.com/BH8GCJ/dsh-xp-luna) (MIT; see `LICENSE`).
- Pixel-font plugin, font route and CSS: **FuKeWang** —
  [dsh-xp-pixel-font](https://github.com/FuKeWang/dsh-xp-pixel-font) (MIT; see
  `LICENSE-dsh-xp-pixel-font`).
- **Fusion Pixel 12px Proportional**: © 2022 TakWolf — SIL Open Font License
  1.1 (see `LICENSE-OFL.txt`).

See also the preserved upstream notes in `README-dsh-xp-pixel-font.md` and
`THIRD_PARTY_NOTICES.md`.
