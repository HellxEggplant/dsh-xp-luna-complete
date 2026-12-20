# dsh-xp-luna-complete

A Windows XP Luna theme for DeepSeek Harness with the **Fusion Pixel 12px
Proportional** font and the **old QQ chat window** included — one install.

This is a community merge of two MIT-licensed plugins plus a local old QQ chat
window layer:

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
- The expanded sidebar is dressed as the Windows XP Luna **Start menu**: a
  blue header with the profile name, a white two-pane body for global panels
  and the workspace/session list, and the blue settings footer.
  The 所有项目 button at the bottom of the left column behaves like XP's
  All Programs: clicking it retracts the left column and reveals the
  workspace/session list across the sidebar; click 所有项目 again to go back.
- The conversation area can look like an old QQ chat window: profile avatars,
  pale-blue bubbles, a retro composer, a "与 DeepSeek 聊天中..." strip and
  optional message/approval sounds. Configure it in Settings → 老 QQ 聊天窗.

## Requirements

- DeepSeek Harness `>=0.3.0-rc.1 <0.4.0-0` (verified on `0.3.0-rc.4`).
- Light mode. The theme removes itself when the host is in dark mode.

## Install

### From npm / the plugin market

Once listed, install **XP Luna 完整版（XP 皮肤 + 点阵字体 + 老 QQ 聊天窗）**
from the plugin market's Themes tab.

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

## Old QQ chat window settings

Settings → 老 QQ 聊天窗 controls that layer: enable/disable the incoming and
approval sounds, adjust volume, and preview both. The avatars, bubbles,
composer and dialogs are styled by the same client module and stacked on top
of the XP Luna theme. Send is silent on purpose: old QQ had no send sound.

## What changed from upstream

- The `dsh-xp-pixel-font` host font route lives at
  `/dsh-xp-luna/font.woff2` (and its OFL license at
  `/dsh-xp-luna/font-license`).
- Its `@font-face` and `--dsh-font-family-text` rule now live inside the XP
  Luna stylesheet and are therefore mounted and removed with the theme.
- The separate client module and `shell.overlay` registration from
  `dsh-xp-pixel-font` are gone.
- Neither the theme's token layer nor its settings behavior was changed.
- The old QQ chat window layer's client factory is combined into the same
  browser module; it registers its own settings section and DOM styling.

## Credits

- Windows XP Luna theme, settings, wallpaper routes: **BH8GCJ** —
  [dsh-xp-luna](https://github.com/BH8GCJ/dsh-xp-luna) (MIT; see `LICENSE`).
- Pixel-font plugin, font route and CSS: **FuKeWang** —
  [dsh-xp-pixel-font](https://github.com/FuKeWang/dsh-xp-pixel-font) (MIT; see
  `LICENSE-dsh-xp-pixel-font`).
- **Fusion Pixel 12px Proportional**: © 2022 TakWolf — SIL Open Font License
  1.1 (see `LICENSE-OFL.txt`).
- Old QQ chat window layer, avatars, cover styling and sounds: original local
  work for this profile (see `SOUND-CREDITS.md` for sound provenance).

See also the preserved upstream notes in `README-dsh-xp-pixel-font.md` and
`THIRD_PARTY_NOTICES.md`.
