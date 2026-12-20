/**
 * Client half of the XP Luna + old QQ chat window bundle.
 *
 * The XP Luna theme and the old QQ conversation styling are two independently
 * installed plugin factories, combined into one module so the whole look is a
 * single install. Each factory keeps its own scope: its styles, slots, settings
 * sections, effects and cleanup logic are unchanged.
 */
window.__ModuleLoader__.load({
  id: 'dsh-xp-luna-complete',
  factory(require) {
    const xpPlugin = (() => {
    const React = require('react');
    const h = React.createElement;

    /** Luna palette (identical values for both modes; the layer only runs in light). */
    const LUNA = {
      // ---- surfaces ---------------------------------------------------------
      '--dsw-alias-bg-base': '#ECE9D8',
      '--dsw-alias-bg-layer-1': '#FFFFFF',
      '--dsw-alias-bg-layer-2': '#F7F5EC',
      '--dsw-alias-bg-layer-3': '#E8E4D4',
      '--dsw-alias-bg-overlay': '#ECE9D8',
      '--dsw-alias-bg-module-platform': '#DCD8C8',
      '--dsw-alias-bg-multi-select': '#E8E4D4',
      '--dsw-alias-bg-skeleton': 'rgba(0, 0, 0, 0.06)',
      '--dsw-alias-bg-document-preview': '#F7F5EC',
      '--dsw-alias-bg-document-selection': 'rgba(49, 106, 197, 0.35)',
      '--dsw-alias-label-document-preview': '#3B3B33',
      '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.30)',
      '--dsw-alias-bg-mask-2': 'rgba(0, 0, 0, 0.15)',
      '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.48)',
      '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.88)',
      '--dsw-alias-bg-mask-drop': 'rgba(255, 255, 255, 0.70)',

      // ---- borders ----------------------------------------------------------
      '--dsw-alias-border-inverted': '#FFFFFF',
      '--dsw-alias-border-inverted2': 'rgba(255, 255, 255, 0)',
      '--dsw-alias-border-l1': '#DCD8C8',
      '--dsw-alias-border-l2': '#C9C5B4',
      '--dsw-alias-border-l2-darkmode-thin': '#C9C5B4',
      '--dsw-alias-border-l3': '#ACA899',
      '--dsw-alias-border-l4': '#8A8678',

      // ---- brand ------------------------------------------------------------
      '--dsw-alias-brand-primary': '#0054E3',
      '--dsw-alias-brand-primary-invert': '#FFFFFF',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#0054E3',
      '--dsw-alias-brand-text': '#003399',
      '--dsw-alias-link': '#0054E3',

      // ---- text -------------------------------------------------------------
      '--dsw-alias-label-primary': '#000000',
      '--dsw-alias-label-primary-dimmed': '#1F1F1A',
      '--dsw-alias-label-primary-foreground': '#FFFFFF',
      '--dsw-alias-label-primary-inverted': '#FFFFFF',
      '--dsw-alias-label-primary-bluish': '#003399',
      '--dsw-alias-label-secondary': '#3B3B33',
      '--dsw-alias-label-tertiary': '#5B5B52',
      '--dsw-alias-label-caption': '#6E6C60',
      '--dsw-alias-label-dimmed': '#C7C4B5',
      '--dsw-alias-label-shimmer': 'color-mix(in srgb, #000000 30%, transparent)',
      '--dsw-alias-label-deep-diving': '#1F4E9C',
      '--dsw-alias-label-deep-diving-shimmer': '#4A7FD0',
      '--dsw-alias-menu-icon': '#2B2B25',

      // ---- buttons ----------------------------------------------------------
      '--dsw-alias-button-contrast-fill': '#3B3B33',
      '--dsw-alias-button-elevated-fill': '#FFFFFF',
      '--dsw-alias-button-floating-fill': '#FFFFFF',
      '--dsw-alias-button-floating-hover': '#F1EFE2',
      '--dsw-alias-button-ghost-active-border': '#8A8678',
      '--dsw-alias-button-ghost-active-fill': '#E8E4D4',
      '--dsw-alias-button-ghost-active-hover': '#DCD8C8',
      '--dsw-alias-button-info-fill': '#0054E3',
      '--dsw-alias-button-info-hover': '#1A6AE8',
      '--dsw-alias-button-primary-dimmed': '#E8E4D4',
      '--dsw-alias-button-primary-fill': '#0054E3',
      '--dsw-alias-button-primary-hover': '#003DB3',

      // ---- interaction ------------------------------------------------------
      '--dsw-alias-interactive-bg-hover': 'rgba(49, 106, 197, 0.10)',
      '--dsw-alias-interactive-bg-hover-solid': '#E8E4D4',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(49, 106, 197, 0.16)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(204, 0, 0, 0.08)',
      '--dsw-alias-interactive-bg-active': 'rgba(49, 106, 197, 0.22)',

      // ---- states -----------------------------------------------------------
      '--dsw-alias-state-business-primary': '#316AC5',
      '--dsw-alias-state-business-tertiary': '#C6D3EF',
      '--dsw-alias-state-success-primary': '#2E8B22',
      '--dsw-alias-state-success-secondary': '#4FB31B',
      '--dsw-alias-state-success-tertiary': '#DFF0D0',
      '--dsw-alias-state-warn-primary': '#C07A00',
      '--dsw-alias-state-warn-secondary': '#E8A33D',
      '--dsw-alias-state-warn-tertiary': '#FDF1D6',
      '--dsw-alias-state-warn-label': '#8A5A00',
      '--dsw-alias-state-error-primary': '#CC0000',
      '--dsw-alias-state-error-secondary': '#E05252',
      '--dsw-alias-state-idle-primary': '#ACA899',
      '--dsw-alias-state-done-primary': '#7A4BB8',

      // ---- markdown / code --------------------------------------------------
      '--dsw-alias-markdown-citation': '#F1EFE2',
      '--dsw-alias-markdown-code-block': '#FFFFFF',
      '--dsw-alias-markdown-code-block-banner': '#EDEADE',
      '--dsw-alias-markdown-code-segment-selected': '#FFFFFF',
      '--dsw-alias-markdown-code-segment-unselected': '#E8E4D4',
      '--dsw-alias-markdown-inline-code': '#F5F3EA',
      '--dsw-alias-markdown-placeholder': '#F1EFE2',
      '--dsw-alias-markdown-tag': '#E3DFCF',
      '--dsw-alias-code-diff-added': 'rgba(46, 139, 34, 0.10)',
      '--dsw-alias-code-diff-deleted': 'rgba(204, 0, 0, 0.10)',
      '--dsw-alias-file-diff-added-bg': '#E6F4E7',
      '--dsw-alias-file-diff-added-gutter': '#EDF7ED',
      '--dsw-alias-file-diff-added-marker': '#01A241',
      '--dsw-alias-file-diff-deleted-bg': '#FCE6E2',
      '--dsw-alias-file-diff-deleted-gutter': '#FDECE9',
      '--dsw-alias-file-diff-deleted-marker': '#BA2723',

      // ---- scrollbar --------------------------------------------------------
      '--dsw-alias-scrollbar-bg-l1': '#C9C5B4',
      '--dsw-alias-scrollbar-bg-l2': '#C9C5B4',
      '--dsw-alias-scrollbar-hover-l1': '#A9A496',
      '--dsw-alias-scrollbar-hover-l2': '#8A8678',
      '--dsh-scrollbar-width': '14px',
      '--dsh-scrollbar-thumb-border': '3px',
      '--dsh-scrollbar-track-margin': '0px',

      // ---- region-specific --------------------------------------------------
      '--dsw-specific-bubble': '#FFFFFF',
      '--dsw-specific-bubble-highlight': '#E8F0FE',
      '--dsw-specific-input-major': '#FFFFFF',
      '--dsw-specific-login-input': '#F7F5EC',
      '--dsw-specific-selector': '#E8E4D4',
      '--dsw-specific-sidebar-fill': '#2A6FE0',
      '--dsw-specific-sidebar-nav-item-active': '#C6D3EF',
      '--dsw-specific-sidebar-nav-item-active-accent': '#316AC5',
      '--dsw-specific-tip': '#FFFFE1',
      '--dsw-menu-surface-fill': '#FFFFFF',
      '--dsw-alias-menu-group-header-fill': '#EDEADE',
      '--dsw-specific-menu': '#FFFFFF',
      '--dsw-alias-tooltip-bg': '#FFFFE1',
      '--dsw-alias-tooltip-key-bg': '#F0EBB8',
      '--dsw-alias-toast-bg': '#316AC5',
      '--dsw-alias-toast-label': '#FFFFFF',
      '--dsw-alias-turn-trigger-bg': '#F1EFE2',
      '--dsw-alias-turn-trigger-bg-hover': '#E8E4D4',
      '--dsw-alias-switch-thumb': '#FFFFFF',

      // ---- illustration, settings, onboarding ------------------------------
      '--dsw-alias-illustration-background': '#F7F5EC',
      '--dsw-alias-illustration-backing': '#DCD8C8',
      '--dsw-alias-illustration-detail': '#ACA899',
      '--dsw-alias-illustration-surface': '#FFFFFF',
      '--dsw-alias-illustration-inset': '#F1EFE2',
      '--dsw-alias-illustration-shadow': '#DCD8C8',
      '--dsw-alias-settings-card-fill': '#FFFFFF',
      '--dsw-alias-settings-card-stroke': '#ACA899',
      '--dsw-alias-onboarding-accent': '#0054E3',
      '--dsw-alias-onboarding-card-fill': '#FFFFFF',
      '--dsw-alias-onboarding-checkbox-border': '#8A8678',
      '--dsw-alias-onboarding-secondary-fill': '#E8E4D4',

      // ---- geometry and material -------------------------------------------
      '--dsw-radius-xs': '2px',
      '--dsw-radius-sm': '3px',
      '--dsw-radius-md': '4px',
      '--dsw-radius-lg': '6px',
      '--dsw-radius-xl': '8px',
      '--dsw-radius-panel': '8px',
      // XP corners are circular, not the superellipse the base sheet prefers.
      '--dsw-corner-shape': 'round',
      '--dsw-focus-ring-color': '#316AC5',
      '--dsw-shadow-lv1': '0 1px 2px rgba(0, 0, 0, 0.14)',
      '--dsw-shadow-lv1-blur': '0 2px 6px rgba(0, 0, 0, 0.10)',
      '--dsw-shadow-lv2': '0 2px 5px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.12)',
      '--dsw-shadow-lv3': '0 0 0 1px #ACA899, 0 6px 16px rgba(0, 0, 0, 0.22)',
      // XP menus and dialogs are opaque: no frosted glass, no backdrop blur.
      '--dsw-menu-backdrop-filter': 'none',
      '--dsw-mask-blur': 'none',
      '--dsw-linear-gradient-think': 'linear-gradient(180deg, #FFFFFF 20.19%, rgba(255, 255, 255, 0) 100%)',
      '--dsw-linear-think-select': 'linear-gradient(180deg, #F1EFE2 20.19%, rgba(241, 239, 226, 0) 100%)',
    };

    /** `overrideTokens` requires an explicit value per colour scheme. */
    const TOKENS = Object.fromEntries(
      Object.entries(LUNA).map(([name, value]) => [name, { light: value, dark: value }]),
    );

    /**
     * Structure the token layer cannot reach: the desktop behind the shell, the
     * taskbar column, and the framed window with its Luna titlebar.
     *
     * The frame's element children: sidebar (1), centre (2), rightbar (3),
     * bottom row (4), overlay layer (5), leading seat (6). `DocumentTitle` and
     * the React fragment render no element, so the indices stay stable.
     */
    const CSS = `
/* Window material. --xp-window-alpha is the beige's opacity, --xp-window-blur
   softens the wallpaper behind it. Current: 0.75 / 4px (light glass, photo
   shapes readable through it). More solid: 0.85 / 18px. Heavier glass:
   0.65 / 8px; below 0.6 the text contrast starts to suffer. */
html {
  --xp-window-alpha: 0.75;
  --xp-window-blur: 4px;
  --xp-bg-blur: 0px;
}

/* The desktop layer: the wallpaper lives on a fixed body pseudo-element, not
   on the body background, so the desktop blur can be applied without
   filtering the app UI above it. --xp-wallpaper comes from the Host settings
   route; the gradient is the fallback until the user imports an image. */
/* The body must not paint over the fixed desktop pseudo: the body background
   paints above a negative-z-index descendant, which would hide the wallpaper
   and leave the bare blue canvas. Keep only the html colour as the fallback. */
html {
  background-color: #245EDC;
}

body {
  background: transparent !important;
}

/* Tooltips keep the XP pale-yellow bubble, but the primitives colour their
   text with a static white token. Target the bubble itself (role="tooltip")
   instead of the static palette: overriding that palette would also darken
   surfaces such as bg-base and the toast label. */
[role="tooltip"] {
  background-color: #FFFFE1 !important;
  color: #1A1A1A !important;
}

/* Question options mark a recommended choice with a small chip that uses the
   sidebar accent as its background and the info-button fill as its text.
   Both are blue in Luna, so the label disappeared into the chip. */
[data-option-row] [class*="_badge"] {
  background-color: #316AC5 !important;
  color: #FFFFFF !important;
}

/* Native selects used by plugin pages (e.g. billion-context's version
   picker) inherit the page colour while Chromium opens a light popup; on a
   dark card that produced white options on white. Pin the light scheme and
   dark ink so both the control and its list stay readable. */
select,
option {
  /* The plugin page styles its own <select> with a class, which outranks a
     bare element selector; !important keeps the control and its popup dark
     on white instead of inheriting the page's near-white text. */
  color: #1A1A1A !important;
  background-color: #FFFFFF !important;
  color-scheme: light !important;
}

/* On a dark desktop (BreezeDark, GNOME prefer-dark) the native popup follows
   the OS palette while the plugin card paints dark, so a forced light scheme
   leaves the option list light with light text. Let the control follow the
   system scheme there; a light desktop keeps the white control above. */
@media (prefers-color-scheme: dark) {
  select,
  option {
    color: #F5F5F5 !important;
    background-color: #1F1F1F !important;
    color-scheme: dark !important;
  }
}

body::before {
  content: "";
  position: fixed;
  inset: -64px;
  z-index: -1;
  background-color: #245EDC;
  background-image: var(--xp-wallpaper, linear-gradient(180deg, #4A9BF7 0%, #9CC4F2 48%, #A9C87E 52%, #6E9C46 100%));
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  filter: blur(var(--xp-bg-blur));
  pointer-events: none;
  will-change: filter;
}

/* The shell paint stops at the frame so the desktop shows around the window.
   The second selector outranks [data-windows-titlebar] .frame, which the
   Desktop shell adds on Linux and Windows and which would otherwise paint the
   whole frame with the sidebar fill token. */
div:has(> [data-shell-overlay]) { background: transparent; }
html[data-windows-titlebar] div:has(> [data-shell-overlay]) { background: transparent; }

/* ---- taskbar: the sidebar column --------------------------------------- */
div:has(> [data-shell-overlay]) > div:first-child {
  background: linear-gradient(180deg, #4A9BF7 0%, #2A6FE0 46%, #1747A8 100%);
  border-right: 1px solid #10347C;
  box-shadow:
    inset 1px 0 0 rgba(255, 255, 255, 0.45),
    inset -1px 0 0 rgba(255, 255, 255, 0.12),
    3px 0 14px rgba(0, 0, 0, 0.30);

  --dsw-specific-sidebar-fill: transparent;
  --dsw-alias-label-primary: #FFFFFF;
  /* Inverted labels sit on white fills in the taskbar (the build-version
     pill), so they need a dark ink rather than the global white. */
  --dsw-alias-label-primary-inverted: #0B2E63;
  --dsw-alias-label-primary-dimmed: #FFFFFF;
  --dsw-alias-label-secondary: rgba(255, 255, 255, 0.88);
  --dsw-alias-label-tertiary: rgba(255, 255, 255, 0.78);
  --dsw-alias-label-caption: rgba(255, 255, 255, 0.66);
  --dsw-alias-label-dimmed: rgba(255, 255, 255, 0.45);
  --dsw-alias-brand-text: #FFFFFF;
  --dsw-alias-menu-icon: #FFFFFF;
  --dsw-alias-link: #FFFFFF;
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.16);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.22);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.28);
  --dsw-alias-border-l4: rgba(255, 255, 255, 0.38);
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.16);
  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.26);
  --dsw-alias-interactive-bg-hover-solid: rgba(255, 255, 255, 0.16);
  --dsw-alias-interactive-bg-hover-accent: rgba(255, 255, 255, 0.22);
  --dsw-alias-bg-layer-1: rgba(9, 38, 92, 0.55);
  --dsw-alias-bg-layer-2: rgba(9, 38, 92, 0.68);
  --dsw-alias-bg-layer-3: rgba(9, 38, 92, 0.45);
  --dsw-alias-bg-overlay: #1747A8;
  --dsw-alias-bg-module-platform: rgba(255, 255, 255, 0.14);
  --dsw-alias-bg-multi-select: rgba(255, 255, 255, 0.18);
  --dsw-alias-bg-skeleton: rgba(255, 255, 255, 0.18);
  --dsw-specific-input-major: rgba(6, 30, 76, 0.42);
  --dsw-specific-selector: rgba(255, 255, 255, 0.16);
  --dsw-specific-tip: rgba(255, 255, 255, 0.14);
  --dsw-specific-sidebar-nav-item-active: rgba(255, 255, 255, 0.24);
  --dsw-specific-sidebar-nav-item-active-accent: #FFFFFF;
  --dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.10);
  --dsw-alias-settings-card-stroke: rgba(255, 255, 255, 0.28);
  --dsw-alias-button-elevated-fill: rgba(255, 255, 255, 0.18);
  --dsw-alias-button-floating-fill: #1747A8;
  --dsw-alias-button-floating-hover: #2A6FE0;
  --dsw-alias-button-ghost-active-fill: rgba(255, 255, 255, 0.22);
  --dsw-alias-button-ghost-active-hover: rgba(255, 255, 255, 0.30);
  --dsw-alias-state-business-primary: #FFFFFF;
  --dsw-alias-focus-ring-color: #FFFFFF;
}

/* The official wordmark draws "deepseek" with currentColor and the
   "Harness" badge as a currentColor rectangle whose letters use the
   inverted-label token. On the blue taskbar currentColor is white, which
   turned the badge into a white pill with invisible white letters. Keep the
   badge a white pill with dark ink in both colour schemes: the stock dark
   theme paints it exactly that way, so a dark pill here would make the badge
   flip colour when the user switches mode. */
div:has(> [data-shell-overlay]) > div:first-child [class*="_brandName"] svg > rect {
  fill: #FFFFFF;
}
div:has(> [data-shell-overlay]) > div:first-child [class*="_brandName"] svg path[fill^="var("] {
  fill: #0B2E63;
}

/* ---- window: the centre column ----------------------------------------- */
div:has(> [data-shell-overlay]) > div:nth-child(2) {
  /* The host derives the transcript width as clamp(680, column * 0.64, 920),
     so the window must reach ~1440px for the text column to hit its own
     920px ceiling. The percentage keeps a strip of desktop on smaller screens. */
  max-width: min(1440px, 92%);
  width: 100%;
  justify-self: center;
  margin: 14px 0;
  box-sizing: border-box;
  background: #ECE9D8;
  border: 1px solid #8A8678;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  isolation: isolate;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.38);
}

/* Glass for the window. It used to be limited to pages that carried a
   conversation, plugin-bar or task-manager marker, but DSH 0.2.1-rc.5 ships
   some of those pages without the marker, which silently disabled the
   opacity slider there. Apply the material to the whole window instead. */
div:has(> [data-shell-overlay]) > div:nth-child(2) {
  background: transparent;
}

/* The glass is a masked wallpaper layer, not a backdrop-filter. A backdrop
   filter re-samples the page wallpaper on every style change, which repaints
   the image while a slider is dragged. Here the blurred copy is painted once
   in its own layer; changing the blur re-renders only this layer, and the
   tint below is a separate layer whose opacity is composited. The fixed
   attachment keeps the copy aligned with the sharp wallpaper outside. */
div:has(> [data-shell-overlay]) > div:nth-child(2)::before {
  content: "";
  position: absolute;
  inset: -64px;
  z-index: -1;
  background-image: var(--xp-wallpaper, linear-gradient(180deg, #4A9BF7 0%, #9CC4F2 48%, #A9C87E 52%, #6E9C46 100%));
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  filter: blur(var(--xp-window-blur));
  pointer-events: none;
  will-change: filter;
}

div:has(> [data-shell-overlay]) > div:nth-child(2)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #ECE9D8;
  opacity: var(--xp-window-alpha);
  pointer-events: none;
  will-change: opacity;
}

/* The glass is a visual choice made in the theme settings. Do not fall back
   to an opaque window when the OS reports reduced transparency: Windows
   Server and many desktops disable transparency effects by default, which
   silently made the opacity slider do nothing there. */

/* ---- Plugins page: the same Luna titlebar over the glass ------------- */
/* The page bar paints the full-width band; the page's own header sits on it,
   so its title, intro and tab labels invert to white over the blue. The
   toolbar buttons keep their own light/dark surfaces, which stay readable. */
div[data-plugin-bar][data-natural]::before {
  background: linear-gradient(180deg, #4A9BF7 0%, #2A6FE0 44%, #1747A8 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -1px 0 rgba(0, 0, 0, 0.35);
}
[data-plugin-bar] [data-plugin-header-part="title"] {
  color: #FFFFFF;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
}
[data-plugin-bar] [data-plugin-header-part="intro"] {
  color: rgba(255, 255, 255, 0.85);
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.3);
}
[data-plugin-bar] [data-plugin-header-part="intro"] button {
  color: rgba(255, 255, 255, 0.85);
}
/* The host's segmented control paints a beige track, which reads like a
   piece of the body floating on the blue. Turn it into plain titlebar tabs:
   transparent track, white labels, active underline. */
[data-plugin-bar] [data-plugin-header-part="tabs"] [role="tablist"] {
  display: flex;
  gap: 18px;
  width: fit-content;
  min-width: 0;
  padding: 0;
  background: transparent;
  border: 0;
  box-shadow: none;
}
[data-plugin-bar] [data-plugin-header-part="tabs"] [role="tablist"] > [aria-hidden="true"] {
  display: none;
}
[data-plugin-bar] [data-plugin-header-part="tabs"] [role="tab"] {
  padding: 4px 0 6px;
  border-bottom: 2px solid transparent;
  border-radius: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.78);
  font-weight: 500;
}
[data-plugin-bar] [data-plugin-header-part="tabs"] [role="tab"]:hover {
  background: transparent;
  color: #FFFFFF;
}
[data-plugin-bar] [data-plugin-header-part="tabs"] [role="tab"][aria-selected="true"],
[data-plugin-bar] [data-plugin-header-part="tabs"] [role="tab"][aria-selected="true"]:hover {
  color: #FFFFFF;
  border-bottom-color: #FFFFFF;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.3);
}

/* ---- automation tasks page: a scrolling Luna band --------------------- */
/* The page paints its own beige surface, so without this rule the window
   glass never shows. Its heading is content (it scrolls), so the titlebar is
   a background on the scroll container, painted local: it travels with the
   heading instead of sticking. Band height = heading padding-top + the
   button row (28 + 32). */
section[data-testid="task-manager-page"] {
  background: transparent;
}
section[data-testid="task-manager-page"] > div:first-child > div:first-child {
  background-image: linear-gradient(180deg, #4A9BF7 0%, #2A6FE0 44%, #1747A8 calc(100% - 1px), #10347C 100%);
  background-repeat: no-repeat;
  background-size: 100% 60px;
  background-attachment: local;
}
section[data-testid="task-manager-page"] div:has(> h1) > h1 {
  color: #FFFFFF;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
}

/* ---- XP command buttons: the tasks and Plugins toolbars --------------- */
/* Both pages put these buttons on the blue band; the flat host fills are
   replaced with the Luna 3D surface (light bevel, dark text). The Plugins
   add control is a split button, so its halves share one border. */
section[data-testid="task-manager-page"] div:has(> h1) button,
[data-plugin-bar] [data-plugin-header-part="toolbar"] button,
[data-dsh-market-plugins-tab="true"] div:has(> h2) + div button,
[data-dsh-market-plugins-tab="true"] button[aria-expanded],
[data-dsh-market-plugins-tab="true"] button[aria-haspopup="menu"] {
  box-sizing: border-box;
  border: 1px solid #003C74;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.10) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #FFFFFF 0%, #F2F0E7 48%, #DCD8C7 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.75),
    inset 0 -1px 0 rgba(0, 0, 0, 0.10),
    0 1px 2px rgba(0, 0, 0, 0.22);
  color: #1F1F1A;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
}
section[data-testid="task-manager-page"] div:has(> h1) button:hover,
[data-plugin-bar] [data-plugin-header-part="toolbar"] button:hover,
[data-dsh-market-plugins-tab="true"] div:has(> h2) + div button:hover,
[data-dsh-market-plugins-tab="true"] button[aria-expanded]:hover,
[data-dsh-market-plugins-tab="true"] button[aria-haspopup="menu"]:hover {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.16) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #FFFFFF 0%, #FBF9F2 48%, #E7E3D5 100%);
}
section[data-testid="task-manager-page"] div:has(> h1) button:active,
[data-plugin-bar] [data-plugin-header-part="toolbar"] button:active,
[data-dsh-market-plugins-tab="true"] div:has(> h2) + div button:active,
[data-dsh-market-plugins-tab="true"] button[aria-expanded]:active,
[data-dsh-market-plugins-tab="true"] button[aria-haspopup="menu"]:active {
  background: linear-gradient(180deg, #E2DECF 0%, #EFEBDD 100%);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.25);
}
section[data-testid="task-manager-page"] div:has(> h1) button:disabled,
[data-plugin-bar] [data-plugin-header-part="toolbar"] button:disabled,
[data-dsh-market-plugins-tab="true"] div:has(> h2) + div button:disabled,
[data-dsh-market-plugins-tab="true"] button[aria-expanded]:disabled,
[data-dsh-market-plugins-tab="true"] button[aria-haspopup="menu"]:disabled {
  background: linear-gradient(180deg, #F4F2EA 0%, #E6E2D5 100%);
  color: rgba(31, 31, 26, 0.45);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
}
[data-plugin-bar] [data-plugin-header-part="toolbar"] span[role="group"] {
  border: 1px solid #003C74;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.10) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #FFFFFF 0%, #F2F0E7 48%, #DCD8C7 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.75),
    inset 0 -1px 0 rgba(0, 0, 0, 0.10),
    0 1px 2px rgba(0, 0, 0, 0.22);
  overflow: hidden;
}
[data-plugin-bar] [data-plugin-header-part="toolbar"] span[role="group"] button {
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: #1F1F1A;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
}
[data-plugin-bar] [data-plugin-header-part="toolbar"] span[role="group"] button:hover {
  background: rgba(255, 255, 255, 0.55);
}
[data-plugin-bar] [data-plugin-header-part="toolbar"] span[role="group"] button:active {
  background: rgba(0, 0, 0, 0.08);
}
[data-plugin-bar] [data-plugin-header-part="toolbar"] span[role="group"] button + button {
  border-left: 1px solid #7F9DB9;
}

/* ---- plugin market: clear the sticky search band --------------------- */
/* The market's sticky search header paints the opaque beige work surface,
   which reads as a warm band around the search field on the glass page. Let
   the glass through; the blur keeps the row legible when results scroll
   underneath it. */
/* The market floats its search row over the results while scrolling. Instead
   of a flat beige strip, give the row its own copy of the glass: the same
   wallpaper, blur and tint as the window. It covers the cards behind it and
   keeps the same colour as the rest of the window. */
[data-dsh-market-plugins-tab="true"] [class*="_stickyHead"] {
  background: transparent !important;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.10);
}
[data-dsh-market-plugins-tab="true"] [class*="_stickyHead"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: var(--xp-wallpaper, linear-gradient(180deg, #4A9BF7 0%, #9CC4F2 48%, #A9C87E 52%, #6E9C46 100%));
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  filter: blur(var(--xp-window-blur));
  pointer-events: none;
}
[data-dsh-market-plugins-tab="true"] [class*="_stickyHead"]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #ECE9D8;
  opacity: var(--xp-window-alpha);
  pointer-events: none;
}

/* ---- desktop caption: the native 40px drag strip ----------------------- */
/* The Desktop shell reserves this band on Linux and Windows; paint it with
   the same Luna gradient as the conversation header instead of a flat fill. */
html[data-windows-titlebar] div:has(> [data-shell-overlay])::before {
  background: linear-gradient(180deg, #4A9BF7 0%, #2A6FE0 46%, #1747A8 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -1px 0 rgba(0, 0, 0, 0.35);
}

/* Windows draws the caption buttons on a solid rectangle of its own, and that
   rectangle cannot carry a gradient. A gradient under it leaves a visible
   vertical seam where the native block starts, so on Windows the whole strip
   uses the same solid fill as the overlay. Linux keeps the Luna gradient. */
html[data-platform="win32"][data-windows-titlebar] div:has(> [data-shell-overlay])::before {
  background: #2A6FE0;
}

/* The Desktop shell mounts its caption menu (Application / Edit) into that
   band from a shadow root, so only the inherited variables can reach it. */
[data-windows-menu] {
  --dsw-alias-label-primary: #FFFFFF;
  --dsw-alias-label-secondary: rgba(255, 255, 255, 0.92);
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.24);
  --dsw-alias-state-business-primary: #FFFFFF;
}

/* The Desktop preload samples the native caption palette from an invisible
   probe appended to <body>: it reads --dsw-specific-sidebar-fill for the
   strip and --dsw-alias-label-primary for the glyphs. The Web UI can set that
   token inline on <body>, which beats a token override, so the strip came out
   white; the probe also renders its cssText without spaces after the colons,
   which the old spaced attribute selector never matched. Force both values on
   the probe element itself and match the actual inline signature. */
body > span[style*="position:fixed"][style*="visibility:hidden"][style*="pointer-events:none"],
body > span[style*="position: fixed"][style*="visibility: hidden"][style*="pointer-events: none"] {
  background-color: #2A6FE0 !important;
  color: #FFFFFF !important;
}

/* The conversation canvas repaints the base colour itself. Clear only that
   surface so the glass shows once; sticky covers (composer shelf, compaction
   and disclosure headers) keep the opaque token so content cannot bleed
   through them while scrolling. */
div:has(> [data-shell-overlay]) > div:nth-child(2) div[data-phase] {
  background-color: transparent;
}

/* The composer seat fades to the opaque work surface, which reads as a white
   band under the glass. Keep the glass; the composer card has its own surface.
   The attribute pair outranks the shell's .root[data-phase] .composerSeat rule. */
div[data-phase] [data-composer-seat][data-conversation-region="composer"] {
  background: none;
}

/* ---- titlebar: the conversation header --------------------------------- */
/* Scoped to the conversation root: other main panels keep the host's own
   header, so their controls are not painted white-on-blue. */
div:has(> [data-shell-overlay]) > div:nth-child(2) div[data-phase] header[data-window-drag] {
  background-image:
    linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.10) 45%, rgba(255, 255, 255, 0) 56%),
    linear-gradient(180deg, #4A9BF7 0%, #2A6FE0 44%, #1747A8 100%);
  background-color: #2A6FE0;
  border-bottom: 1px solid #10347C;
  box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.18);
  /* Inherited by the title text; keeps it readable on the gradient. */
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);

  --dsw-alias-label-primary: #FFFFFF;
  --dsw-alias-label-primary-dimmed: #FFFFFF;
  --dsw-alias-label-secondary: rgba(255, 255, 255, 0.86);
  --dsw-alias-label-tertiary: rgba(255, 255, 255, 0.76);
  --dsw-alias-label-caption: rgba(255, 255, 255, 0.70);
  --dsw-alias-label-dimmed: rgba(255, 255, 255, 0.45);
  --dsw-alias-menu-icon: #FFFFFF;
  --dsw-alias-link: #FFFFFF;
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.18);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.24);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.30);
  --dsw-alias-border-l4: rgba(255, 255, 255, 0.40);
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.18);
  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.28);
  --dsw-alias-interactive-bg-hover-solid: rgba(255, 255, 255, 0.18);
  --dsw-alias-bg-layer-1: rgba(9, 38, 92, 0.45);
  --dsw-alias-bg-layer-2: rgba(9, 38, 92, 0.60);
  --dsw-alias-bg-layer-3: rgba(9, 38, 92, 0.35);
  --dsw-specific-selector: rgba(255, 255, 255, 0.18);
  --dsw-alias-state-business-primary: #FFFFFF;
}

/* ---- XP caption trio: the header's right-hand controls ----------------- */
/* The utilities row is the sibling immediately before the header corner, so
   this stays clear of anything rendered elsewhere in the header. The row is
   tightened into one caption group; the far-right control wears the close
   colour, mirroring the XP trio. */
div:has(+ [data-conversation-header-corner]) { gap: 2px; }
[data-conversation-header-corner] { margin-left: 2px; }

div:has(+ [data-conversation-header-corner]) button,
[data-conversation-header-corner] button {
  box-sizing: border-box;
  border: 1px solid #0E3A8A;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.1) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #5FA6F0 0%, #2A66D2 50%, #1747A8 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.18),
    0 1px 1px rgba(0, 0, 0, 0.25);
  color: #FFFFFF;
}
div:has(+ [data-conversation-header-corner]) button:hover,
[data-conversation-header-corner] button:hover {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.12) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #79B8F7 0%, #3575DE 50%, #1C50B4 100%);
}
div:has(+ [data-conversation-header-corner]) button:active,
[data-conversation-header-corner] button:active {
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
}

/* Split control: one tile around the whole thing, both halves transparent. */
div:has(+ [data-conversation-header-corner]) [data-open-target] {
  box-sizing: border-box;
  border: 1px solid #0E3A8A;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.1) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #5FA6F0 0%, #2A66D2 50%, #1747A8 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.18),
    0 1px 1px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}
div:has(+ [data-conversation-header-corner]) [data-open-target]:hover {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.12) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #79B8F7 0%, #3575DE 50%, #1C50B4 100%);
}
div:has(+ [data-conversation-header-corner]) [data-open-target] button {
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

/* The session "more" menu renders inline inside the header, whose label
   tokens are white for the blue caption band, and its buttons inherited the
   caption-button paint. Put the menu surface back on dark ink and a flat
   item background so the menu reads as a menu. */
[data-menu-material] {
  --dsw-alias-label-primary: #1A1A1A;
  --dsw-alias-label-secondary: #4A4A44;
  --dsw-alias-label-caption: #5A5A52;
  --dsw-alias-menu-icon: #1A1A1A;
  --dsw-alias-interactive-bg-hover: rgba(49, 106, 197, 0.10);
}
[data-menu-material] [role="menuitem"] {
  border: 0 !important;
  border-radius: var(--dsw-radius-md, 6px) !important;
  background: transparent !important;
  box-shadow: none !important;
  color: #1A1A1A !important;
}
[data-menu-material] [role="menuitem"]:hover {
  background: rgba(49, 106, 197, 0.10) !important;
}

/* Optional: keep the header's right-hand trio down to three controls by
   hiding the schedule trigger in this row only (sidebar marks keep it).
   Delete this rule to bring the button back. */
div:has(+ [data-conversation-header-corner]) [data-schedule-reminder-entry] {
  display: none;
}

/* The right-panel expand control closes the trio with the XP close colour;
   the shipped utility buttons stay blue so the red sits where a window's
   close button would be. */
[data-conversation-header-corner] button,
[data-conversation-header-corner] [data-sidebar-right-expand] {
  border-color: #6E0F05;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.12) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #F0603F 0%, #C42A17 50%, #8C0F06 100%);
}
[data-conversation-header-corner] button:hover,
[data-conversation-header-corner] [data-sidebar-right-expand]:hover {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.16) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #FF7A57 0%, #D8391F 50%, #9C1407 100%);
}
[data-conversation-header-corner] button:active,
[data-conversation-header-corner] [data-sidebar-right-expand]:active {
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5);
}

/* ---- settings page ---------------------------------------------------- */
/* A whole page in Settings (settings.section), not a floating overlay. It
   edits the wallpaper and the window material; the Host persists both. */
.xp-settings {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.xp-settings__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}
.xp-settings__intro {
  margin: -8px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 1.6;
}
.xp-settings__section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 6px;
  background: var(--dsw-alias-bg-base);
}
.xp-settings__heading {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.xp-settings__preview {
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 4px;
  background: linear-gradient(180deg, #4A9BF7 0%, #9CC4F2 48%, #A9C87E 52%, #6E9C46 100%);
}
.xp-settings__preview img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.xp-settings__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.xp-settings__row label {
  min-width: 96px;
  font-size: 13px;
}
.xp-settings__row input[type="range"] {
  flex: 1;
  min-width: 120px;
}
.xp-settings__value {
  min-width: 44px;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.xp-settings__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.xp-settings__button {
  box-sizing: border-box;
  height: 28px;
  padding: 0 12px;
  border: 1px solid #003C74;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.10) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #FFFFFF 0%, #F2F0E7 48%, #DCD8C7 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.75),
    inset 0 -1px 0 rgba(0, 0, 0, 0.10),
    0 1px 2px rgba(0, 0, 0, 0.22);
  color: #1F1F1A;
  cursor: pointer;
  font: inherit;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
}
.xp-settings__button:hover {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.16) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #FFFFFF 0%, #FBF9F2 48%, #E7E3D5 100%);
}
.xp-settings__button:active {
  background: linear-gradient(180deg, #E2DECF 0%, #EFEBDD 100%);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.25);
}
.xp-settings__button:disabled {
  background: linear-gradient(180deg, #F4F2EA 0%, #E6E2D5 100%);
  color: rgba(31, 31, 26, 0.45);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
}
.xp-settings__link {
  color: #003399;
  font-size: 12px;
  text-decoration: underline;
}
.xp-settings__hint {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.6;
}
.xp-settings__status {
  margin: 0;
  color: #1F6B1F;
  font-size: 12px;
}
.xp-settings__error {
  margin: 0;
  color: #B00020;
  font-size: 12px;
}
.xp-settings__loading {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}

/* Bundled Fusion Pixel 12px Proportional (SIL OFL 1.1). This block lives in
   the same stylesheet as the XP Luna palette, so the pixel face is only in
   force while the light-mode XP theme itself is mounted. */
@font-face {
  font-family: 'XP Pixel';
  src: url('/dsh-xp-luna/font.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
body {
  --dsh-font-family-text: 'XP Pixel', 'Fusion Pixel 12px Proportional zh_hans',
    Tahoma, 'MS Sans Serif', 'Microsoft Sans Serif', 'WenQuanYi Zen Hei Sharp',
    '宋体', SimSun, 'Songti SC', 'PingFang SC' !important;
}


/* ---- XP Start menu: the expanded sidebar --------------------------------
   Reference: the Windows XP Luna Start menu. The expanded sidebar keeps its
   live DSH controls but is painted as the Start menu: a blue identity header,
   a white two-pane body (global panels at left, workspace/session browser at
   right) and the blue log-off bar (the settings seat). The old taskbar rule
   earlier in this sheet remains the collapsed-rail fallback. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child {
  box-sizing: border-box;
  border: 2px solid #0A4DBF;
  border-bottom: 0;
  border-radius: 9px 9px 0 0;
  background: #0A4DBF;
  box-shadow: 3px 0 14px rgba(0, 0, 0, 0.30), inset 0 0 0 1px rgba(255, 255, 255, 0.38);
  overflow: hidden;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-slot="sidebar"] > div[class*="_root"] {
  padding: 0;
  color: #172B4D;
  background-color: #FFFFFF;
  background-image: linear-gradient(180deg, #2E80E5 0, #0E55C4 32px, #0A49B3 84px, #FFFFFF 84px);
  background-repeat: no-repeat;
  background-size: 100% 84px;
  --dsw-specific-sidebar-fill: #FFFFFF;
  --dsw-alias-label-primary: #172B4D;
  --dsw-alias-label-primary-dimmed: #172B4D;
  --dsw-alias-label-secondary: #365172;
  --dsw-alias-label-tertiary: #5B6F8E;
  --dsw-alias-label-caption: #6B7C95;
  --dsw-alias-label-dimmed: #A0B0C5;
  --dsw-alias-brand-text: #003399;
  --dsw-alias-link: #003399;
  --dsw-alias-menu-icon: #264C77;
  --dsw-alias-border-l1: #C9D9ED;
  --dsw-alias-border-l2: #A8C4E5;
  --dsw-alias-border-l3: #78A4DC;
  --dsw-alias-border-l4: #447CC8;
  --dsw-alias-interactive-bg-hover: #D5E7FC;
  --dsw-alias-interactive-bg-active: #BFD9F9;
  --dsw-alias-interactive-bg-hover-solid: #D5E7FC;
  --dsw-alias-interactive-bg-hover-accent: #C0DCFB;
  --dsw-alias-bg-layer-1: #FFFFFF;
  --dsw-alias-bg-layer-2: #E8F2FE;
  --dsw-alias-bg-layer-3: #D4E7FB;
  --dsw-alias-bg-overlay: #F4F9FF;
  --dsw-alias-bg-module-platform: #E1EFFC;
  --dsw-alias-bg-multi-select: #D1E6FC;
  --dsw-alias-bg-skeleton: #E9F1FA;
  --dsw-specific-input-major: #FFFFFF;
  --dsw-specific-selector: #E8F3FF;
  --dsw-specific-sidebar-nav-item-active: #BBD7F7;
  --dsw-specific-sidebar-nav-item-active-accent: #2256A8;
  --dsw-alias-settings-card-fill: #F5F9FF;
  --dsw-alias-settings-card-stroke: #A9C5E9;
  --dsw-alias-button-elevated-fill: #FFFFFF;
  --dsw-alias-button-floating-fill: #FFFFFF;
  --dsw-alias-button-floating-hover: #ECF5FF;
  --dsw-alias-button-ghost-active-fill: #BAD7F8;
  --dsw-alias-button-ghost-active-hover: #D0E4FB;
  --dsw-alias-state-business-primary: #2256A8;
  --dsw-alias-focus-ring-color: #2256A8;
}
/* The macOS strip (window traffic lights + collapse toggle) and the identity
   row share the blue title band. Keep the toggle white on blue. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_topStrip"] {
  color: #FFFFFF;
  --dsw-alias-label-secondary: #FFFFFF;
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.20);
  background: transparent;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_logoRow"] {
  height: 44px;
  padding: 0 8px;
  margin-top: -12px;
  color: #FFFFFF;
  background: transparent;
  --dsw-alias-brand-text: #FFFFFF;
  --dsw-alias-label-primary: #FFFFFF;
  --dsw-alias-label-primary-inverted: #0B2E63;
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.20);
}
/* Whale mark as the square Start-menu user picture. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandIdentity"] { height: 44px; gap: 9px; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandMark"] {
  width: 42px;
  height: 42px;
  border: 2px solid #FFFFFF;
  border-radius: 5px;
  box-sizing: border-box;
  background: linear-gradient(135deg, #A9D4FF 0%, #3A86E8 46%, #1550B4 100%);
  box-shadow: 0 0 0 1px #0A3D9F, 2px 2px 4px rgba(0, 0, 0, 0.32);
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandMark"] svg { width: 30px; height: 30px; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandName"] { height: 44px; font-size: 20px; letter-spacing: 0.03em; text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.45); }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandName"][data-xp-start-user] {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0;
  line-height: 20px;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandName"][data-xp-start-user]::after {
  content: attr(data-xp-start-user);
  color: #DCEBFF;
  font-size: 11px;
  font-weight: 400;
  line-height: 13px;
  letter-spacing: 0;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.45);
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_brandName"] svg { max-height: 28px; }
/* New Session: the top white Start-menu entry. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_newSessionRow"] {
  margin: 0;
  padding: 4px 8px 5px;
  background: #FFFFFF;
  border-bottom: 1px solid #B7CFEF;
}
/* Two-pane menu body: left = global panels, right = workspaces/sessions. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] {
  grid-template-columns: 124px minmax(0, 1fr) !important;
  grid-template-rows: 1fr !important;
  column-gap: 0 !important;
  row-gap: 0 !important;
  align-content: stretch !important;
  align-items: stretch !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow-y: auto !important;
  background: linear-gradient(90deg, #FFFFFF 0 124px, #D2E5FA 124px 100%) !important;
  --dsh-sidebar-row-padding: 6px;
  --dsh-sidebar-label-gap: 4px;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""]::before,
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""]::after { display: none !important; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav {
  position: sticky;
  top: 0;
  grid-column: 1 !important;
  grid-row: 1 !important;
  min-width: 0;
  margin: 0 !important;
  padding: 4px 0 6px 3px;
  gap: 0 !important;
  border-right: 1px solid #9CBBE2;
  background: #FFFFFF;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > div {
  grid-column: 2 !important;
  grid-row: 1 !important;
  min-width: 0;
  padding: 0 2px 0 4px;
  box-sizing: border-box;
}
/* Compact left-column panel rows; hide the per-row pin affordance (it does
   not fit in a Start-menu column), the hover actions stay reachable via the
   panel's own context menu. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelEntry"] { border: 0; border-radius: 2px; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelRow"] {
  min-height: 42px;
  padding: 4px 6px;
  gap: 6px;
  border: 0;
  border-radius: 2px;
  color: #14335F;
  font-size: 13px;
  line-height: 18px;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelRow"]:hover { background: #316AC5; color: #FFFFFF; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelUnpin"] { display: none; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelTrailing"] { display: none; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelGlyph"] { width: 30px; height: 30px; flex: none; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [class*="_panelGlyph"] svg { width: 30px !important; height: 30px !important; }
/* Keep the workspace toolbar usable at the narrow right-column width. */
/* The XP Start menu's “All Programs” row now lives at the bottom of the left
   column (the toggle effect inserts a button in the panel-list nav). Clicking
   it reveals the workspace/session list in the right pane. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [data-xp-all-programs] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 34px;
  box-sizing: border-box;
  flex: none;
  margin: auto 0 0;
  padding: 0 22px 0 4px;
  border: 1px solid #9CB8D9;
  border-top-color: #FFFFFF;
  border-radius: 3px;
  background: linear-gradient(180deg, #FFFFFF 0%, #F4F9FF 55%, #E7F2FE 100%);
  color: #0E2B53;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 1px 0 #FFFFFF;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [data-xp-all-programs]:hover {
  border-color: #6F9FD7;
  background: linear-gradient(180deg, #FFFFFF 0%, #EAF3FF 55%, #D8E8FC 100%);
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [data-xp-all-programs]:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, #2256A8);
  outline-offset: -2px;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""] > nav [data-xp-all-programs]::after {
  content: "";
  position: absolute;
  right: 8px;
  top: 50%;
  width: 0;
  height: 0;
  margin-top: -7px;
  border-top: 7px solid transparent;
  border-bottom: 7px solid transparent;
  border-left: 11px solid #49A63A;
  filter: drop-shadow(1px 1px 0 #1E661C);
  pointer-events: none;
}

/* Closed: the workspace header is gone and only the left-column All
   Programs button is visible. Open: the normal compact toolbar returns. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-workspace-header]:not([data-xp-workspaces-open]) { display: none !important; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-workspace-header][data-xp-workspaces-open] { height: 28px; padding-left: 4px; gap: 2px; justify-content: flex-start; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-workspace-header][data-xp-workspaces-open] [class*="_sectionLabel"] { font-size: 11px; font-weight: 700; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-workspace-header][data-xp-workspaces-open] [class*="_sectionLabel"]::after {
  content: "";
  display: inline-block;
  width: 0;
  height: 0;
  margin-left: 4px;
  vertical-align: -1px;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 6px solid #49A63A;
  filter: drop-shadow(0.5px 0.5px 0 #1E661C);
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-workspace-header][data-xp-workspaces-open] [class*="_iconButton"] { width: 22px; height: 22px; }
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-workspace-header]:not([data-xp-workspaces-open]) + [data-sidebar-list-area] { display: none !important; }

/* Opening 所有项目 retracts the left column all the way and lets the
   workspace/session list use the full sidebar width (XP All Programs). */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""]:has([data-sidebar-workspace-header][data-xp-workspaces-open]) {
  grid-template-columns: 0 minmax(0, 1fr) !important;
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [data-sidebar-scrollport=""]:has([data-sidebar-workspace-header][data-xp-workspaces-open]) > nav {
  display: none !important;
}

/* Bottom bar: the old Start menu's blue log-off band, carrying the DSH
   settings/profile seat. */
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_footArea"] {
  padding: 4px 4px 6px;
  color: #FFFFFF;
  background: linear-gradient(180deg, #2E7FE0 0%, #0D53C5 46%, #083B9D 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --dsw-alias-label-primary: #FFFFFF;
  --dsw-alias-label-secondary: #ECF3FF;
  --dsw-alias-label-tertiary: #D6E4FA;
  --dsw-alias-label-caption: #C3D7F2;
  --dsw-alias-label-dimmed: #9BB7E0;
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.18);
  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.26);
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.24);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.30);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.36);
  --dsw-alias-border-l4: rgba(255, 255, 255, 0.46);
}
div:has(> [data-shell-overlay]):not([data-sidebar-collapsed]) > div:first-child [class*="_scrollFade"] { display: none; }


`;

    /** Same-origin routes owned by the Host half. */
    const SETTINGS_ROUTE = '/dsh-xp-luna/settings';
    const WALLPAPER_ROUTE = '/dsh-xp-luna/wallpaper';
    const WALLPAPER_OFFICIAL = 'https://microsoft.design/wp-content/uploads/2025/08/microsoft_nostalgic.zip';
    const DEFAULT_SETTINGS = { alpha: 0.75, blur: 4, backgroundBlur: 0 };

    const LUNA_TEXT = {
      zh: {
        settingsNav: 'XP Luna 主题',
        title: 'XP Luna 主题设置',
        intro: '调整壁纸和窗口材质。设置保存在 DSH 数据目录（不在仓库里），壁纸只在你自己的机器上。',
        wallpaper: '桌面壁纸',
        wallpaperOn: '当前使用已导入的壁纸。',
        wallpaperNone: '尚未设置壁纸，当前使用渐变底色。',
        import: '导入本地图片…',
        remove: '移除壁纸',
        removeNote: '移除后会删除本机保存的壁纸文件，并恢复主题默认渐变背景。',
        official: '从微软官方渠道下载推荐壁纸（ZIP）',
        recommended: '推荐：Microsoft_Nostalgic_Windows_Wallpaper_4k.jpg（微软官方 4K 怀旧壁纸包）。插件不附带、不自动下载；请从微软官方下载解压后导入。',
        supports: '支持 JPG、JPEG、PNG、WebP；也可以导入你自己的 Bliss.jpg。请确保你有权使用该图片。',
        small: '这张图只有 {0}×{1}，铺满窗口可能显得模糊；建议使用 1920×1080 以上的图片。',
        window: '窗口与背景',
        alpha: '窗口不透明度',
        blur: '窗口背景模糊',
        backgroundBlur: '桌面背景模糊',
        autoSaving: '正在自动保存…',
        autoSaved: '已自动保存。',
        autoHint: '拖动即时生效，松开后自动保存。',
        saveFailed: '保存失败，请稍后重试。',
        wallpaperSaved: '壁纸已保存。',
        wallpaperFailed: '壁纸操作失败，请稍后重试。',
        removed: '壁纸已移除。',
        badType: '仅支持 JPG、JPEG、PNG、WebP。',
        lightOnly: '这些样式只在浅色模式下生效。',
        statusUnavailable: '无法读取设置，请确认插件已启用并重启桌面应用。',
        loading: '正在读取设置…',
        previewAlt: '当前壁纸预览',
      },
      en: {
        settingsNav: 'XP Luna theme',
        title: 'XP Luna settings',
        intro: 'Adjust the wallpaper and the window material. Settings live in the DSH data directory (not in the repository); the wallpaper stays on your machine.',
        wallpaper: 'Desktop wallpaper',
        wallpaperOn: 'Using the imported wallpaper.',
        wallpaperNone: 'No wallpaper yet — using the gradient fallback.',
        import: 'Import a local image…',
        remove: 'Remove wallpaper',
        removeNote: 'Removing it deletes the wallpaper file stored on this machine and restores the theme\u2019s default gradient.',
        official: 'Download the recommended wallpaper from Microsoft\u2019s official source (ZIP)',
        recommended: 'Recommended: Microsoft_Nostalgic_Windows_Wallpaper_4k.jpg from Microsoft’s official 4K nostalgic wallpaper pack. This plugin does not bundle or download it; download it from Microsoft and import the extracted JPG.',
        supports: 'JPG, JPEG, PNG and WebP are supported; your own Bliss.jpg works too. Make sure you have the right to use the image.',
        small: 'This image is only {0}×{1}; it may look blurry when stretched. 1920×1080 or larger is recommended.',
        window: 'Window & background',
        alpha: 'Window opacity',
        blur: 'Window blur',
        backgroundBlur: 'Desktop blur',
        autoSaving: 'Saving automatically…',
        autoSaved: 'Saved automatically.',
        autoHint: 'Changes apply as you drag and save automatically.',
        saveFailed: 'Could not save the settings. Try again.',
        wallpaperSaved: 'Wallpaper saved.',
        wallpaperFailed: 'The wallpaper operation failed. Try again.',
        removed: 'Wallpaper removed.',
        badType: 'Only JPG, JPEG, PNG and WebP are supported.',
        lightOnly: 'These styles only apply in light mode.',
        statusUnavailable: 'Could not read the settings. Make sure the plugin is enabled and restart the desktop app.',
        loading: 'Reading settings…',
        previewAlt: 'Current wallpaper preview',
      },
    };

    /** Locale service, resolved optionally so the theme also mounts on hosts without it. */
    let localeFace;

    function activeLocale() {
      try {
        const snapshot = localeFace?.getSnapshot?.();
        if (snapshot && typeof snapshot.active === 'string') return snapshot.active;
      } catch {}
      const documentLanguage = typeof document !== 'undefined' ? document.documentElement.lang : '';
      return typeof documentLanguage === 'string' ? documentLanguage : '';
    }

    function lunaText() {
      return activeLocale().toLowerCase().startsWith('zh') ? LUNA_TEXT.zh : LUNA_TEXT.en;
    }

    /**
     * Apply the material, and touch the wallpaper only when it actually
     * changed. Re-setting --xp-wallpaper to a cache-busted URL on every
     * slider tick makes the browser fetch and decode the image again, which
     * flashes the desktop colour behind the glass. `forceWallpaper` is for
     * the import/remove actions, not for material changes.
     */
    function applyRemoteSettings(settings, forceWallpaper = false) {
      const root = document.documentElement;
      const alpha = typeof settings?.alpha === 'number' ? Math.min(1, Math.max(0.5, settings.alpha)) : DEFAULT_SETTINGS.alpha;
      const blur = typeof settings?.blur === 'number' ? Math.min(20, Math.max(0, Math.round(settings.blur))) : DEFAULT_SETTINGS.blur;
      const backgroundBlur = typeof settings?.backgroundBlur === 'number' ? Math.min(20, Math.max(0, Math.round(settings.backgroundBlur))) : DEFAULT_SETTINGS.backgroundBlur;
      root.style.setProperty('--xp-window-alpha', String(alpha));
      root.style.setProperty('--xp-window-blur', blur + 'px');
      root.style.setProperty('--xp-bg-blur', backgroundBlur + 'px');
      if (settings?.wallpaper !== true) {
        root.style.removeProperty('--xp-wallpaper');
        return;
      }
      if (!forceWallpaper && root.style.getPropertyValue('--xp-wallpaper') !== '') return;
      const suffix = forceWallpaper ? '?t=' + Date.now() : '';
      root.style.setProperty('--xp-wallpaper', 'url("' + WALLPAPER_ROUTE + suffix + '")');
    }

    function clearRemoteSettings() {
      const root = document.documentElement;
      root.style.removeProperty('--xp-window-alpha');
      root.style.removeProperty('--xp-window-blur');
      root.style.removeProperty('--xp-wallpaper');
    }

    async function fetchRemoteSettings() {
      const response = await fetch(SETTINGS_ROUTE, { headers: { accept: 'application/json' } });
      if (!response.ok) throw new Error('http ' + response.status);
      return await response.json();
    }

    /** The whole Settings page; registered through `settings.section`. */
    function XpLunaSettings() {
      const text = lunaText();
      const [settings, setSettings] = React.useState(null);
      const [busy, setBusy] = React.useState(false);
      const [status, setStatus] = React.useState('');
      const [error, setError] = React.useState('');
      const [preview, setPreview] = React.useState(0);
      const [dimensions, setDimensions] = React.useState(null);
      const [, setLocaleRevision] = React.useState(0);
      const file = React.useRef(null);
      const timer = React.useRef(null);
      const latest = React.useRef(null);
      const sequence = React.useRef(0);

      React.useEffect(() => {
        if (!localeFace || typeof localeFace.subscribe !== 'function') return undefined;
        return localeFace.subscribe(() => setLocaleRevision((value) => value + 1));
      }, []);

      React.useEffect(() => {
        let alive = true;
        fetchRemoteSettings()
          .then((value) => {
            if (alive) {
              latest.current = value;
              setSettings(value);
            }
          })
          .catch(() => {
            if (!alive) return;
            setError(text.statusUnavailable);
            setSettings({ ...DEFAULT_SETTINGS, wallpaper: false });
          });
        return () => {
          alive = false;
        };
      }, []);

      // Flush the last slider position if the page closes during the debounce.
      React.useEffect(() => () => {
        if (timer.current !== null) {
          window.clearTimeout(timer.current);
          timer.current = null;
          const pending = latest.current;
          if (pending !== null) void persist(pending, ++sequence.current);
        }
      }, []);

      if (settings === null) {
        return h('p', { className: 'xp-settings__loading' }, text.loading);
      }

      const update = (key, value) => {
        const next = { ...settings, [key]: value };
        latest.current = next;
        setSettings(next);
        applyRemoteSettings(next);
        setError('');
        setStatus(text.autoSaving);
        const seq = ++sequence.current;
        if (timer.current !== null) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => {
          timer.current = null;
          void persist(next, seq);
        }, 300);
      };

      async function persist(next, seq) {
        try {
          const response = await fetch(SETTINGS_ROUTE, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ alpha: next.alpha, blur: next.blur, backgroundBlur: next.backgroundBlur }),
          });
          if (!response.ok) throw new Error('http ' + response.status);
          const saved = await response.json();
          if (seq !== sequence.current) return;
          // Keep the wallpaper flag owned by upload/remove; only the material
          // values belong to this save. Fall back to the value we sent when an
          // older Host does not know a field yet.
          const alpha = typeof saved.alpha === 'number' ? saved.alpha : next.alpha;
          const blur = typeof saved.blur === 'number' ? saved.blur : next.blur;
          const backgroundBlur = typeof saved.backgroundBlur === 'number' ? saved.backgroundBlur : next.backgroundBlur;
          setSettings((current) => ({ ...current, alpha, blur, backgroundBlur }));
          latest.current = { ...latest.current, alpha, blur, backgroundBlur };
          setStatus(text.autoSaved);
        } catch (failure) {
          if (seq !== sequence.current) return;
          setError(text.saveFailed);
        }
      }

      const upload = async (picked) => {
        if (!/^image\/(jpeg|jpg|png|webp)$/.test(picked.type)) {
          setError(text.badType);
          return;
        }
        setBusy(true);
        setStatus('');
        setError('');
        try {
          const response = await fetch(WALLPAPER_ROUTE, {
            method: 'POST',
            headers: { 'content-type': picked.type },
            body: picked,
          });
          if (!response.ok) throw new Error('http ' + response.status);
          const next = { ...settings, wallpaper: true };
          latest.current = next;
          setSettings(next);
          setPreview(Date.now());
          setDimensions(null);
          applyRemoteSettings(next, true);
          setStatus(text.wallpaperSaved);
        } catch (failure) {
          setError(text.wallpaperFailed);
        } finally {
          setBusy(false);
        }
      };

      const remove = async () => {
        setBusy(true);
        setStatus('');
        setError('');
        try {
          const response = await fetch(WALLPAPER_ROUTE, { method: 'DELETE' });
          if (!response.ok) throw new Error('http ' + response.status);
          const next = { ...settings, wallpaper: false };
          latest.current = next;
          setSettings(next);
          applyRemoteSettings(next);
          setStatus(text.removed);
        } catch (failure) {
          setError(text.wallpaperFailed);
        } finally {
          setBusy(false);
        }
      };

      const dimensionsHint =
        dimensions !== null && dimensions[0] > 0 && dimensions[0] < 1920
          ? text.small.replace('{0}', String(dimensions[0])).replace('{1}', String(dimensions[1]))
          : '';

      return h('div', { className: 'xp-settings' },
        h('h2', { className: 'xp-settings__title' }, text.title),
        h('p', { className: 'xp-settings__intro' }, text.intro),
        h('section', { className: 'xp-settings__section' },
          h('h3', { className: 'xp-settings__heading' }, text.wallpaper),
          h('div', { className: 'xp-settings__preview' },
            settings.wallpaper
              ? h('img', {
                  src: WALLPAPER_ROUTE + '?t=' + preview,
                  alt: text.previewAlt,
                  onLoad: (event) => {
                    const image = event.currentTarget;
                    setDimensions([image.naturalWidth, image.naturalHeight]);
                  },
                })
              : null,
          ),
          h('p', { className: 'xp-settings__hint' }, settings.wallpaper ? text.wallpaperOn : text.wallpaperNone),
          h('div', { className: 'xp-settings__actions' },
            h('button', {
              type: 'button',
              className: 'xp-settings__button',
              disabled: busy,
              onClick: () => file.current?.click(),
            }, text.import),
            settings.wallpaper
              ? h('button', { type: 'button', className: 'xp-settings__button', disabled: busy, onClick: remove }, text.remove)
              : null,
            h('input', {
              ref: file,
              type: 'file',
              accept: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
              hidden: true,
              onChange: (event) => {
                const input = event.currentTarget;
                const picked = input.files !== null && input.files.length > 0 ? input.files[0] : undefined;
                input.value = '';
                if (picked !== undefined) upload(picked);
              },
            }),
          ),
          settings.wallpaper ? h('p', { className: 'xp-settings__hint' }, text.removeNote) : null,
          h('a', { className: 'xp-settings__link', href: WALLPAPER_OFFICIAL, target: '_blank', rel: 'noreferrer' }, text.official),
          h('p', { className: 'xp-settings__hint' }, text.recommended),
          h('p', { className: 'xp-settings__hint' }, text.supports),
          dimensionsHint !== '' ? h('p', { className: 'xp-settings__hint' }, dimensionsHint) : null,
        ),
        h('section', { className: 'xp-settings__section' },
          h('h3', { className: 'xp-settings__heading' }, text.window),
          h('div', { className: 'xp-settings__row' },
            h('label', { htmlFor: 'xp-luna-alpha' }, text.alpha),
            h('input', {
              id: 'xp-luna-alpha',
              type: 'range',
              min: 50,
              max: 100,
              step: 1,
              value: Math.round(Number(settings.alpha ?? 0.75) * 100),
              onChange: (event) => update('alpha', Number(event.currentTarget.value) / 100),
            }),
            h('span', { className: 'xp-settings__value' }, Math.round(Number(settings.alpha ?? 0.75) * 100) + '%'),
          ),
          h('div', { className: 'xp-settings__row' },
            h('label', { htmlFor: 'xp-luna-blur' }, text.blur),
            h('input', {
              id: 'xp-luna-blur',
              type: 'range',
              min: 0,
              max: 20,
              step: 1,
              value: settings.blur,
              onChange: (event) => update('blur', Number(event.currentTarget.value)),
            }),
            h('span', { className: 'xp-settings__value' }, settings.blur + 'px'),
          ),
          h('div', { className: 'xp-settings__row' },
            h('label', { htmlFor: 'xp-luna-bg-blur' }, text.backgroundBlur),
            h('input', {
              id: 'xp-luna-bg-blur',
              type: 'range',
              min: 0,
              max: 20,
              step: 1,
              value: settings.backgroundBlur ?? 0,
              onChange: (event) => update('backgroundBlur', Number(event.currentTarget.value)),
            }),
            h('span', { className: 'xp-settings__value' }, (settings.backgroundBlur ?? 0) + 'px'),
          ),
          h('p', { className: 'xp-settings__hint' }, text.autoHint),
          h('p', { className: 'xp-settings__hint' }, text.lightOnly),
        ),
        status !== '' ? h('p', { className: 'xp-settings__status' }, status) : null,
        error !== '' ? h('p', { className: 'xp-settings__error' }, error) : null,
      );
    }

    /** One owned style element; removing it restores the host's own rendering. */
    function installStyles() {
      for (const stale of document.querySelectorAll('style[data-xp-luna]')) stale.remove();
      const element = document.createElement('style');
      element.dataset.plugin = 'dsh-xp-luna';
      element.dataset.xpLuna = '';
      element.textContent = CSS;
      document.head.append(element);
      return () => element.remove();
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        try {
          localeFace = ctx.get?.('locale');

        } catch {
          localeFace = undefined;
        }

        ctx.slots.inject('settings.section', () =>
          ctx.slots.register({
            name: 'settings.section',
            id: 'xp-luna',
            order: 35,
            label: () => lunaText().settingsNav,
          }, XpLunaSettings));

        // The Start-menu header shows the signed-in profile name as a small
        // subline under the DeepSeek wordmark (taken from the settings seat's
        // accessible label, so it follows profile renames and language changes).
        ctx.effect(() => {
          let scheduled = false;
          const sync = () => {
            scheduled = false;
            try {
              const button = document.querySelector('button[aria-label*="当前资料"], button[aria-label*="current profile"], button[aria-label*="Current profile"]');
              if (!button) return;
              const label = button.getAttribute('aria-label') || '';
              const name = label.split(/[:：]/).pop().trim();
              if (!name) return;
              const sidebar = button.closest('div[data-slot="sidebar"]');
              const nameEl = sidebar && sidebar.querySelector('[class*="_brandName"]');
              if (nameEl) nameEl.setAttribute('data-xp-start-user', name);
            } catch {}
          };
          const schedule = () => { if (scheduled) return; scheduled = true; queueMicrotask(sync); };
          sync();
          const observer = new MutationObserver(schedule);
          observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] });
          return () => observer.disconnect();
        }, 'xp-luna: start menu profile');

        // XP's “All Programs” behaviour: a button at the bottom of the left
        // column reveals the workspace/session list in the right pane. Keep the
        // choice across reloads and recreate the button after React remounts.
        ctx.effect(() => {
          const KEY = 'dsh-xp-luna:start-menu-workspaces-open'
          let open = false
          try { open = localStorage.getItem(KEY) === '1' } catch {}

          const ensureProgramsButton = () => {
            const nav = document.querySelector('[data-sidebar-scrollport] > nav')
            if (nav === null) return
            let button = nav.querySelector('[data-xp-all-programs]')
            if (button === null) {
              button = document.createElement('button')
              button.type = 'button'
              button.setAttribute('data-xp-all-programs', '')
              nav.appendChild(button)
            }
            if (button.textContent !== '所有项目') button.textContent = '所有项目'
            button.setAttribute('aria-expanded', open ? 'true' : 'false')
          }
          const sync = () => {
            for (const header of document.querySelectorAll('[data-sidebar-workspace-header]')) {
              if (open) header.setAttribute('data-xp-workspaces-open', '')
              else header.removeAttribute('data-xp-workspaces-open')
              const label = header.querySelector('[class*="_sectionLabel"]')
              if (label !== null && label.textContent !== '所有项目') label.textContent = '所有项目'
            }
            ensureProgramsButton()
          }
          const toggle = () => {
            open = !open
            try { localStorage.setItem(KEY, open ? '1' : '0') } catch {}
            sync()
          }
          const onClick = (event) => {
            const target = event.target
            if (!(target instanceof Element)) return
            if (target.closest('[data-xp-all-programs]') !== null) {
              event.preventDefault()
              toggle()
              return
            }
            const header = target.closest('[data-sidebar-workspace-header]')
            if (header === null) return
            if (target.closest('button, input, a') !== null) return
            toggle()
          }
          sync()
          document.addEventListener('click', onClick, true)
          const observer = new MutationObserver(sync)
          observer.observe(document.body, { childList: true, subtree: true })
          return () => {
            observer.disconnect()
            document.removeEventListener('click', onClick, true)
          }
        }, 'xp-luna: start menu workspaces toggle');

        const source = 'dsh-xp-luna';
        /** Token-layer disposer while the light palette is active. */
        let layer;
        /** Stylesheet disposer while the light palette is active. */
        let styles;
        /** Guards async settings reads against a later teardown. */
        let settingsRequest = 0;

        const teardown = () => {
          settingsRequest += 1;
          clearRemoteSettings();
          if (styles !== undefined) {
            const dispose = styles;
            styles = undefined;
            dispose();
          }
          if (layer !== undefined) {
            const dispose = layer;
            layer = undefined;
            dispose();
          }
        };

        const isDark = () =>
          document.body?.hasAttribute('data-ds-dark-theme') === true ||
          ctx.theme.getTheme().active.colorScheme === 'dark';

        const sync = () => {
          if (isDark()) {
            teardown();
            return;
          }
          if (layer === undefined) {
            // `overrideTokens` emits `theme/change` synchronously. Park a
            // sentinel first so that re-entrant emission sees the layer as
            // present instead of calling `overrideTokens` again forever.
            layer = () => {};
            try {
              layer = ctx.theme.overrideTokens(source, TOKENS);
            } catch (error) {
              layer = undefined;
              throw error;
            }
          }
          if (styles === undefined) styles = installStyles();
          const request = ++settingsRequest;
          fetchRemoteSettings()
            .then((settings) => {
              if (request === settingsRequest) applyRemoteSettings(settings);
            })
            .catch(() => {
              // No Host routes (e.g. an older host): keep the CSS defaults.
            });
        };

        // ui-layout's presenter applies the snapshot from its own
        // `theme/change` listener by rewriting body's inline tokens. Reacting
        // inside the same synchronous emit lets that presenter re-apply the
        // stale snapshot afterwards: the beige layer stayed stuck after
        // switching to dark, and switching back left a bare white page.
        // Coalesce our reaction into a microtask so it runs after every
        // listener has applied, and publishes a clean snapshot of its own.
        let scheduled = false;
        const scheduleSync = () => {
          if (scheduled) return;
          scheduled = true;
          queueMicrotask(() => {
            scheduled = false;
            sync();
          });
        };

        ctx.effect(() => {
          sync();
          const off = ctx.on('theme/change', scheduleSync);
          const observer = new MutationObserver(scheduleSync);
          observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['data-ds-dark-theme'],
          });
          // The presenter writes tokens inline during boot; a late pass keeps
          // the first paint from keeping the stock palette when this plugin
          // mounted before the presenter's first apply.
          const reassert = () => {
            if (layer === undefined || isDark()) return;
            layer = ctx.theme.overrideTokens(source, TOKENS);
          };
          const raf = requestAnimationFrame(reassert);
          const timer = setTimeout(reassert, 350);
          return () => {
            off();
            observer.disconnect();
            cancelAnimationFrame(raf);
            clearTimeout(timer);
            teardown();
          };
        }, 'xp-luna: palette and desktop layers');
      },
    };
    })()
    const qqPlugin = (() => {
    const React = require('react')
    const CSS = `
/* dsh-qq-chat — old QQ (2006-era) conversation-area dressing.
   Scoped to html[data-dsh-qq-chat]; every rule disappears when the plugin is off. */

/* Keep the old-QQ pale-blue tint but leave it translucent so the XP Luna
   window material (opacity / window blur / desktop blur settings) shows
   through instead of being painted over by an opaque backdrop. */
html[data-dsh-qq-chat] [data-conversation-region="chat"] {
  background-color: rgba(238, 246, 255, 0.18) !important;
  background-image: linear-gradient(180deg, rgba(228, 239, 254, 0.28) 0%, rgba(245, 250, 255, 0.20) 44%, rgba(237, 245, 255, 0.25) 100%) !important;
}

/* The little "talking to" strip at the top of an old IM chat window. */
html[data-dsh-qq-chat] [data-conversation-content]::before {
  content: "与 DeepSeek 聊天中...";
  display: block;
  flex: none;
  box-sizing: border-box;
  height: 26px;
  padding: 0 10px;
  border-top: 1px solid #ffffff;
  border-bottom: 1px solid #7c9fca;
  background: linear-gradient(180deg, #eef7ff 0%, #c9e2ff 55%, #a9ccf3 100%);
  color: #0a3b7d;
  font: bold 12px/24px "SimSun", "Songti SC", serif;
  text-align: center;
  letter-spacing: 1px;
  text-shadow: 0 1px 0 rgba(255, 255, 255, .7);
}

/* A small square avatar tile beside user messages. */
html[data-dsh-qq-chat] [data-chat-flow-kind="user"],
html[data-dsh-qq-chat] [data-chat-flow-kind="steering"] {
  position: relative;
  padding-right: 40px !important;
}
html[data-dsh-qq-chat] [data-chat-flow-kind="user"]::before,
html[data-dsh-qq-chat] [data-chat-flow-kind="steering"]::before {
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  box-sizing: border-box;
  border: 1px solid #557a3d;
  border-radius: 3px;
  background: #ffffff url('data:image/webp;base64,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') center / cover no-repeat;
  box-shadow: inset 0 0 0 1px #f1fbe9, 1px 1px 0 #b9c9b0;
  pointer-events: none;
}

/* A small square avatar tile beside the assistant's answer. */
html[data-dsh-qq-chat] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"]) {
  position: relative;
  padding-left: 42px !important;
}
html[data-dsh-qq-chat] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"])::before {
  content: "";
  position: absolute;
  left: 0;
  top: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  box-sizing: border-box;
  border: 1px solid #1d4f95;
  border-radius: 3px;
  background: #2e7fe8 url('data:image/webp;base64,UklGRhIFAABXRUJQVlA4IAYFAABwHACdASo+AEoAPlEmj0UjoiETPAXAOAUEtSRAP6TmPGkfznxp+svvN+o/kV/XOx3+S/Zn1crK/UC/Gf4d/WvzM/rmuHgA/kf9U/yH+A7u/9g8wTAB9En9I5ASA30zf1H59/03pE/Nv9H/0/877iP5t/af+b+f/ew+iq6mazAf0b8QNIz/CD9btkA/pv43bbB+Ge8AfzniAP5n7AP4N/FP6n+Mv78cgBxRJ3+3dC1b3t3yAfLlYH7J+I9UBuxvUBtgP2V9QH7AdQv/OeoB/VeoA9ADy2/ZK/aX0sQeGWDgjzPDWgNQnpczbMWscAD93FfaWcad2x4Xz8xwNTJcHAsEhqj/3Ps0hLQVusyG2fz3njYvvBEHiHtnL3zeyjglAwMw3fAKcQwYardhSClptLv97xRWAMVDiB5fnihS5rqmsL+ahQuC7Tn/5l5GVDj6uWuN/z+B4jmXoC3ztkfT0e2Q89/AANzuqjozWLQ0+mOAEMEdK8AIYI6V4AL+vVaDZqg/DSVXo/ixtXiD8Ts2lVRys6E8ZG0CQrDC+ElW8wqmygM7SxyxODdTl4dfRT8v54M3SBCo/ll+Vx6KQ8g3XDsQf2hBygef9Hy6B1ZivvJRVCTs7MuJIrJgoBuL1yxVjJmuUz7BkBeWeKo+B0YAsjk1sgVdRxik9bZKG5EbALfGOni+zszTOR31qvJrJ2l3WhDeZD3/eJqVbmBHdvdkn//7M5R/4a1yd4jcd0VPrXZ/+dr+aZgc8YVJORGn/a7REeK3Ikao9Jvo2ak2SWFEhDccHouEMfwLn7o3P4RfnvPji97sSvn3P10E9/6D5Bk8F1BKj/prN49//60/Vym6tMalHvXWr9H943HcnZYhOHruxUSAYOX+F+H84JrMl9j/HuRPuzUsmKIGbS25t7/Pnbvxlfh/hfBmfBclBk7wrsmRhf/IGZ/M7jDlFZQ2y9LpnMunv/v/meGbNPWmY9wq6vXeHWyM/SuGWx+fUktzrcl3MVVyHfiIqKKkshnvAhDQ5JRjbSl9grRzavwfa+VCsE42JCM+t9pxAxVU6wZxuOaDLq3NICZiLC4H6zc+lIO4ujkZL6XJGuawhZ3H24WNay9MlCMS3vpPSqrJUhcHu1//qX+Y8dtIaR5RCo3quGs9yI4FcNu2yjRjOw1Bq0FRiKvwY4AL+MU4TmmR4uiaav6Ytko+COmx00vscsfZF7jE0W2s5GV6MIXk9+TmHka7cqFuBNxqwlWBfgYdyCl7CSI8+sOKe3v9wVwtohO/olchGebJLZSYdjw3A2J/t0zDaWY/Y0+/y4VbJyd24c7t/PES6kTWMXVj/gXZf3+5i/p41JWepqJ/iQ8HwWzYoFoXGx6/GbLrGdUKesRH4tF4E3hq4vk0OXhe17s9oSRCxpMmvV+F+1AHgBxGPr2kLbg9kVhLFeez2CboTTr/pf///iNRSF2DeQV1Pc9LMPz9+gEZGW76qV9S4NxES6CP0KIJmnGqBERVGQQOeEynxYqLZuMo67JDzOYP3zHFeZD/if/rp/NUJOIZqvx+DfyyWcQ8GiZL74LKwgZCphDkJkA6YaHcAjq6g835r+ldyWN9fsiqiJumfFXbB31U46fodsgn/xLgilne4X+74XvaQGzxkbZwT5QAs6nF/lBddtSF5cGZ8kJIPCH/ezNgcpVPE6mKJBE+wIVrNnQLn3/2rc7o18yeBYlf3UAAAA==') center / cover no-repeat;
  box-shadow: inset 0 0 0 1px #b2d5ff, 1px 1px 0 #b0c4d8;
  pointer-events: none;
}

/* The old-QQ speech bubble: a pale-blue square with a small right-hand tail. */
html[data-dsh-qq-chat] [data-message-bubble] {
  position: relative !important;
  max-width: 100% !important;
  padding: 5px 10px !important;
  border: 1px solid #92bbd9 !important;
  border-radius: 5px 2px 5px 5px !important;
  background: linear-gradient(180deg, #f1faff 0%, #dbeffd 100%) !important;
  box-shadow: inset 0 1px 0 #ffffff, 1px 1px 0 #c0d2e6 !important;
  color: #123653 !important;
  line-height: 1.55 !important;
}
html[data-dsh-qq-chat] [data-message-bubble]::after {
  content: "";
  position: absolute;
  top: 8px;
  right: -7px;
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 7px solid #92bbd9;
}
html[data-dsh-qq-chat] [data-message-bubble]::before {
  content: "";
  position: absolute;
  top: 9px;
  right: -5px;
  z-index: 1;
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 6px solid #e0f2ff;
}

/* DeepSeek's answers get the matching left-hand QQ bubble. */
html[data-dsh-qq-chat] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"]) > [data-slot="conversation.chat.node"] > [class*="_root"] {
  position: relative;
  box-sizing: border-box;
  width: fit-content;
  max-width: 100%;
  padding: 5px 12px;
  border: 1px solid #92bbd9;
  border-radius: 2px 5px 5px 5px;
  background: linear-gradient(180deg, #ffffff 0%, #e7f4ff 100%);
  box-shadow: inset 0 1px 0 #ffffff, 1px 1px 0 #c0d2e6;
}
html[data-dsh-qq-chat] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"]) > [data-slot="conversation.chat.node"] > [class*="_root"]::before {
  content: "";
  position: absolute;
  top: 8px;
  left: -7px;
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-right: 7px solid #92bbd9;
}
html[data-dsh-qq-chat] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"]) > [data-slot="conversation.chat.node"] > [class*="_root"]::after {
  content: "";
  position: absolute;
  top: 9px;
  left: -5px;
  z-index: 1;
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-right: 6px solid #eef8ff;
}

/* The sender + time line: the host already renders the time inside this row. */
html[data-dsh-qq-chat] [data-chat-flow-kind] [class*="_actions"][data-clock] {
  display: flex !important;
  flex-wrap: wrap;
  align-items: baseline !important;
  gap: 6px !important;
  height: auto !important;
  min-height: 20px;
  padding: 0 !important;
  opacity: 1 !important;
}
html[data-dsh-qq-chat] [data-chat-flow-kind] [class*="_timeStart"],
html[data-dsh-qq-chat] [data-chat-flow-kind] [class*="_timeEnd"] {
  color: #5e6b7e !important;
  font-size: 12px !important;
  line-height: 1.5 !important;
  white-space: nowrap;
}

/* Keep the row of per-message action icons quiet until hover, as in the old client. */
html[data-dsh-qq-chat] [data-chat-flow-kind] [class*="_actions"][data-clock] [class*="_action"]:not([class*="_actions"]) {
  opacity: .35;
  transition: opacity .12s ease;
}
html[data-dsh-qq-chat] [data-chat-flow-kind] [class*="_actions"][data-clock]:hover [class*="_action"] {
  opacity: 1;
}

/* ── Old-QQ / XP input card and Send button ───────────────────────────── */

/* The composer: a flat white field with a classic sunken 1px border. */
html[data-dsh-qq-chat] [data-composer-card] {
  gap: 6px !important;
  padding-top: 4px !important;
  border: 1px solid #7f9db9 !important;
  border-radius: 2px !important;
  background: #ffffff !important;
  box-shadow: inset 0 0 0 1px #dce7f4, 1px 1px 0 #b3c3d4 !important;
}
html[data-dsh-qq-chat] [data-composer-card]:focus-within {
  border-color: #5c83ad !important;
  box-shadow: inset 0 0 0 1px #c7def5, 1px 1px 0 #9fb5cc !important;
}
html[data-dsh-qq-chat] [data-composer-card] [class*="_row"] {
  gap: 8px !important;
  padding: 2px 6px 4px !important;
}

/* The round "+" becomes a small square XP toolbar button. */
html[data-dsh-qq-chat] [data-composer-card] [class*="_add"] {
  width: 24px !important;
  height: 24px !important;
  border: 1px solid #7f9db9 !important;
  border-radius: 2px !important;
  background: linear-gradient(180deg, #ffffff 0%, #dbe8f8 100%) !important;
  box-shadow: inset 0 1px 0 #ffffff, 1px 1px 0 #b3c3d4 !important;
  color: #17385d !important;
}

/* The round blue arrow becomes the classic rectangular "发送(S)" button. */
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: auto !important;
  min-width: 58px;
  height: 26px !important;
  padding: 0 10px !important;
  border: 1px solid #1b4b8a !important;
  border-radius: 2px !important;
  background: linear-gradient(180deg, #8bc2ff 0%, #4a90e8 45%, #2267cb 100%) !important;
  box-shadow: inset 0 0 0 1px #bcdcff, 1px 1px 0 #8ea6c1 !important;
  color: #ffffff !important;
  font-family: inherit !important;
  text-shadow: 0 1px 0 #0e3b75;
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"] > svg {
  display: none !important;
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"]::after {
  content: "发送(S)";
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"][aria-label="停止生成"]::after {
  content: "停止";
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"][aria-label="排队发送"]::after {
  content: "排队发送";
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"][aria-label="插话发送"]::after {
  content: "插话发送";
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"][aria-label="继续生成"]::after {
  content: "继续";
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"][data-sending]::after,
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"][aria-label="正在发送消息"]::after {
  content: "发送中…";
}
html[data-dsh-qq-chat] [data-composer-card] button[class*="_primary"]:hover:not(:disabled) {
  filter: brightness(1.08);
}

/* Settings section: sound options for the old-QQ chat window. */
.qq-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.5;
}
.qq-settings__title { margin: 0; font-size: 18px; font-weight: 600; }
.qq-settings__intro { margin: -8px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 1.6; }
.qq-settings__section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 6px;
  background: var(--dsw-alias-bg-base);
}
.qq-settings__heading { margin: 0; font-size: 14px; font-weight: 600; }
.qq-settings__row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.qq-settings__row > label { min-width: 56px; }
.qq-settings__row input[type="range"] { flex: 1; min-width: 120px; max-width: 360px; accent-color: #2f6fb0; }
.qq-settings__value { min-width: 44px; text-align: right; color: var(--dsw-alias-label-secondary); font-size: 12px; font-variant-numeric: tabular-nums; }
.qq-settings__check { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.qq-settings__check input { accent-color: #2f6fb0; }
.qq-settings__actions { display: flex; flex-wrap: wrap; gap: 8px; }
.qq-settings__button {
  box-sizing: border-box;
  height: 28px;
  padding: 0 12px;
  border: 1px solid #003c74;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.10) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #ffffff 0%, #f2f0e7 48%, #dcd8c7 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.75), inset 0 -1px 0 rgba(0, 0, 0, 0.10), 0 1px 2px rgba(0, 0, 0, 0.22);
  color: #1f1f1a;
  cursor: pointer;
  font: inherit;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
}
.qq-settings__button:hover {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.16) 46%, rgba(255, 255, 255, 0) 47%),
    linear-gradient(180deg, #ffffff 0%, #fbf9f2 48%, #e7e3d5 100%);
}
.qq-settings__button:active { background: linear-gradient(180deg, #e2decf 0%, #efebdd 100%); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.25); }
.qq-settings__hint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }


`

    const QQ_SOUND_INCOMING = 'data:audio/mpeg;base64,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Fq1vBe6xCexa4tbLCv/7cMTAgA+9F0u0ygALoKbmkzHQALX24L17FhJ46osJ9d7Q/hJg1SNL8LcQpCoZ+ltLi5MKGqGLhiVzNp8rn261rX1rXXta2rWtvNavd1e11i1vi1t+ta/1rr+1rf4tb1evd1rX/MF6Hf/yoK1gqe/8qGgEGP///vl+bLKjl8uZNZf2WWPetZZbFDAwQMIHsssstl//////RURUVFRUDBQwUEDCBwQIKGCggYQOEIui/////ysssslZZZZFDAwQMEHBAgYYGCBoFhX/+sVFRUWFhYWFxUVFRHVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LEn4IPGSEW/DeAAZazUAgxD9hVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7cMRtg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV8dwIR01gNOAwepAB0ANZ4CgkAJAvs4W9gCgcLjfrTEAAMRDEDFJ2A3Egvp2wBrABkseAbCOgDRhAx2Pf7UEFgNC8DKIVAw0NAFBwBjgGACg/+mbqZDC44DRjAwsFBBEFhQAMCxSH/2QW7qiPwIgEAYLgiB4j0LFwLBcbIar/+y3TshtDfxmDAEgcAUHQMRg8DFAcAKDhHiaBYP//23/u8LFyAisBtgZAC2BiDbAUQnywHIBbABQDjv/////////4pcoE4MoQQuB65saGBHkHIGK4I8IYP4pd0uH/+3LEbQPAAAGkAAAAIAAANIKAAASRRqwMgARCEIhEAB937CR02EnVLLqRh4GZyEdU3aipfoOEzLTsEAyhhiAQgMEiRAwxURHAltDCxcycxMyHDVVERgToOCzpJMwQIMMDEoGwMQWFBgS6yQqfFVYYwoQDgxTR3CqDnWsIk8sYeAqgp72uYOBvKtMxwAMRCzCQNJMxAELILHLuyRiJEAojsreVd7IXghovQYSAgEDDgNBwuAmpL3eYguR+IyvuU9d5rr88UDgSnwd9y4HZff4gas+Gn0eVdTOloLUkT4XLT+vy37SW8jdaWO/PSzP//4Fbdl6EhCZOW///ctYWEPst2AJ5fsriIAAAYdh8B3jMPFfL0fr0mKCY03DW9QlxP5261LdsWtY26TWHLdrdaaqRXGWZVpuxTQEmkf/7cMT/gBr6Lt4ZKoADwCbntzewAoBJJkP0/XKGzLOy36T/u46y/mFXG9P2KmH63jzKrh//W7X+7l3e8MqDGzcwz3nn21lztzuesO1q1//vYWpTIOWN8m+U9rLVnfKvBt/kdZQAHAUJwAySOwckEhICpGSAOJhJLZsirWrU1hXwzq4Xce565njT5STditTV5XKKSPpHnisegDBJ2NxSMa1ds26Skwz7n2n7rk/jnupUq4d/WOu3q1nHHVjHdvX9z7Y1ld/Ovjjbz/HLWGHO9xq/q3nXw1v79ruGWVWW8xpt1eII0puqqEBx0XBTgERV7TOIUIBeltR02GRgQCgAEt6gGrdMVA8wAA1VV9KzAkCRL9FQEmBgiPFEwiHAcCgoDzAAKMLhPdLKnhMiGc89wjSwuNNnAw2DzFb/+3LErYCQRSFJnP2ACgYkqXaZkABqNHpgiaxjsjFn5Tcbi0mEGUBGYNDgABZkIjmEg+YmAIiAyPoNABKCy0yMtqtfq1bwNAw4ChoOmAwgjoJDZG8gBRZVnyj79I8sdrVu475kRCYwKBC7o6Fi3auS6DcgoCWcuEo2u664SWwOAS+8u448//4oAFQaEAgGiRVZ+ud//kagohBSmMESL8NA1AwEBAQpvqlGAgICAsOJJb/VeiRIlTmkar/+e9VVa5pEiSrzMzPaq7mkQCAUnIkSM5/+8kSMz3mZz//zMzjVUzPqqqpmZxiQCASLHEkqr//tVVVY1VVfz/6qt/aqrvMy1VVeSJGmwUV+T4oKL6Civ/8QU0FFf/QU3IZVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7cMS+ABxVIRoZjgAB5i1cA4ZgAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LEbQPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7cMRtg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU='
    const QQ_SOUND_APPROVAL = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA/+NAwAAAAAAAAAAAAFhpbmcAAAAPAAAADgAACpQAMTExMTExMU5OTk5OTk5YWFhYWFhYYmJiYmJiYnFxcXFxcXGAgICAgICAiYmJiYmJiaenp6enp6entra2tra2tsTExMTExMTOzs7Ozs7O2NjY2NjY2Pb29vb29vb/////////AAAAAExhdmM1OC41NAAAAAAAAAAAAAAAACQCSQAAAAAAAAqUNG15wwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/jYMQAENgCzv9AAACVVFagJ7JQt/A+fE4fLwQLny6ihwoCAYKcQAhh9RyD5+Uct+sH35cH3g//ggCByUOeCAY/xAcxACDsQBj//0//y4fDCq0CxqAIDyavNwopQoXDKrUoa+heuYUHk5pKl4yFViPShRdBE1Ycv0nMLiEWaMQ7Taip4gxipYpCDlQFUlwAMRk1TSOUHkjSZi/Z46yN0fruQ5kUsuSpUhc120HGil2aLY4jkXoDbowVMlEIckQYiqcIr5dmwSFxhqp89RR7I5Rp9gUMSWlVmMpGlybpoa6MRUPrRYrGuFMSrcuS3HqqFtt0xvnsCE3URyctmMwP3WWVOszhhXOcayugMt2M4zqVKMpfcanko/nLYmifGiRzPDnamd6zdygsWoh/KZmzBr9YtrdDoiv1Yyb/42DE6EV0EuJ/mHkAvLtnbGR/e176RCpX18XBdI1rVTpFI2A+ZELjQLxNPly4qaRi3tONz6DGjRtWngMkl4d4jSXW+3tSZEiLRk47KcJcvOm2YaQpCb0mRg1bixHCMy2kxhGB4ET/7r/+vj1qtWvuGjZdLNG+0NLO8NjHmX6Q6aTQwbP9NdR993EwdUqvz8a8Sv8c/r03X3AswCkmBoy1b6f//FFB0uI1CAvAYs1ldYHZpZRoi3JGytpWsE2NIqtqaSbA750oTqCmMqj5UWORhTb88lUUCAiHE3QrmfrK8bNoe3nK2hEYjFsuVQ+1sVWGKpn13//KhqXYtPXftV0zVsj0oUxk5yLsZcgprmUk/2RueFhokOgMZAzxRa2FA5hx7NzWyqMEFouimmQQLT1ukluYgXcZ7znk/+MgxP4dGq7zH8ZAAMEMIHmCwIts3hGbxym14gtyXpf2zhK7OJAgyot7ltkRe6sqhKefTAGVFCL1SVfIe5zloqA4lGhskWe0rRWjP//WeChIRNOvQyZEi0CHfYy4Ae7sZ6q8yy3zTdX/4yDE5Bsy9tpeSMT4XKezQozAr/SljSA8DEAq82kTHgCo6YjqKcOu+jc4AkTIJJ42o/LyUoopqu3NyMk1HxZWnsJsotrlMtDTGVOWFOxnmK2js7UVW3Z+5fVJxrysnXWi+/l0/MW7Kv/jMMTSGcHC3l4whugJVwAWCNMiskyzFm5b+bRCzf0/9LKkxHYGKe40bbve9VpYl4H79bY0SVtWA0Jli3pHkVEBw3Hh5pXd/renwhPNllsmUei38aa01kF4SrDG/fcK9U2P+9brTO58NRO803+eddZJYbYhgcDIJGR5uKHTrGguCizDacalckBL+16NHOpd//f9qUbOnUpXSRJ3Zv/jMMT6IrO+ylzKRQ21r2lmaShZBIBzwiSPJq+F8AIUBIW5NicAIGawaLqcuRMEOEMDKTd1kiXKcR42nnWtYUgQOnu20Caf1mzEUB6kzrxEOcAwGBQtIHBlL5u27F5nb7MsAAIYwCGChYBDA4JpXnh2YYA67qR2Lv33gOBSABEQgtAtUEEFBGoawh12othUwg6X0kYXMYEFEQYjaf/jIMT+GlmGvv9PMACAByN675BUqTtimjderOX7EnlnYpSWHjl7cX2leKp8HhrV6OpQ4/nSRCZxlcjhcUt1ZHYqRjCUs7WwFwQvqxdOlpThxZ228QNq1KvO0e+09/POfnKlvWsZfL8L/+NgxO9NVAau/ZvZAdh3Xf/jPpWosSAqlTFnWflpt+/YxpKfD69LTT8b5ZsVp7OWxOWSmklE9+V3tnPLDDHPLC3nYxv9129qxzf497hqUSypjmUqyWFRQLt6san7VjMdJfgVUaioVWc9VjtyqHrUplsay1WpcfmaWl5/6mqqitFEr7Cw9cbDMdF1UwdclCK4jgLjA7Nhn/hrmalbGippqlHSLOpr6DLX7mqXVf/0WLn/FbqmZonb/+/4////lUWma5Nhtr/j/qv+YvWm/a1ZpNRma9fufVedpbV7aVW8Y3N5JUE+Lzd5W6/083KX3xNvmyE3ogf8bW1jXhZkjSc6hEI7Q6SEMq9u+8Em/j9eSr1WPibFVNueJ1iauKfxIez2pb3NGRcyvRjSnM7vfO91QUZDG9WqU170m//jMMTlJQPS8v/ZQAHbpVfe0v0Zy5zEKUMZKcleqb///+X8tUTMAAcQKCmoqjFfXthFFSed0LiL1cmWkJwwtAGW65tjaUU7GEg8LpkpRVElN4nMyM0CIHYS1WgK53I1n0hWTxWnKxMpNVUmP+/k5OrVUE4iBo9QtzlrhMqDQSEosxeF2GRCK2IWLB08AXDe75/MJRYzplBcNQFGqf/jMMTgHYPm0bR6BL0LtIqqCJ8tiLhLsaUumivRkPDYYONRmi86JRKlQOyrBnVCWWGAky7GpHrSn3m/nZddcqRkcpGqszUl//g7YCIbPUvq/mX9L5SWczNkDoN1DFk3aS7CJGxxo6wYmw7Fqw1d3X5386LbaLaWtgMBpNpL7dZaWozIAACigoz6gwIjAk0HQctfrDgItI2SwHD7G//jIMT5G1G60l5KBjRR5w1GcwGZXQBvRISvYTFQxqHMrloP2Oc45Qx1IXgscCCxlk4wmI4VwJ+U8OEwq56bL2CuWYuSsPwHqJYgp4nEWCG+Uy6jQ4i7bVxO2uKeN3vn5Dl0UjKtNC+l/+MgxOYZsjLCX0YYABQrl4twWeLdqeQWZZSMEfqDSyDWCXl4bWpSP2VCl2sxk3Oxtbg+cFa8iwXkGc/m9DlwbKlhmGabwuZqoqE/gVdtDHhmfOOFmPDvVriVYYWNR4bbHbVE3JpFktb/42DE2kdcFo5dmHgE6QqyRUJ8VJhR1w5wH7U0fLPuHLXUOaZzdQYP7+ZV4Vq6mY2pW5kbMK9qYmyaCeaOGfeyiIhAk+iIc4GOWAxy5tarJFUJhmnjfY//lTsqCoKvEoKgqG1lQVBU9BUFYd+CoKgse6gaBoGn4lBU9ViIGgafwVBYGjxUFQaPf/BYGjywVywNHv4lO/yx7/iIGkxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MgxOgSgAKIncAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU='


    const QQ_SOUND_PREFS_KEY = 'dsh-qq-chat:sound-preferences'
    const QQ_SOUND_DEFAULTS = { enabled: true, volume: 70 }

    function loadQqSoundPrefs() {
      try {
        const saved = JSON.parse(window.localStorage.getItem(QQ_SOUND_PREFS_KEY) || 'null')
        if (saved && typeof saved === 'object') {
          return {
            enabled: saved.enabled !== false,
            volume: typeof saved.volume === 'number' && Number.isFinite(saved.volume)
              ? Math.max(0, Math.min(100, Math.round(saved.volume)))
              : QQ_SOUND_DEFAULTS.volume,
          }
        }
      } catch {}
      return { ...QQ_SOUND_DEFAULTS }
    }

    function saveQqSoundPrefs(prefs) {
      try { window.localStorage.setItem(QQ_SOUND_PREFS_KEY, JSON.stringify(prefs)) } catch {}
    }

    function playQqSound(kind, prefs = loadQqSoundPrefs()) {
      if (!prefs.enabled || prefs.volume <= 0) return
      const src = kind === 'approval' ? QQ_SOUND_APPROVAL : QQ_SOUND_INCOMING
      try {
        const audio = new Audio(src)
        const scale = kind === 'approval' ? 0.4 : 1
        audio.volume = Math.max(0, Math.min(1, (prefs.volume / 100) * scale))
        const playback = audio.play()
        if (playback && typeof playback.catch === 'function') playback.catch(() => {})
      } catch {}
    }

    function QqSoundSettings() {
      const h = React.createElement
      const [prefs, setPrefs] = React.useState(loadQqSoundPrefs)
      const update = (next) => {
        setPrefs(next)
        saveQqSoundPrefs(next)
      }
      return h('div', { className: 'qq-settings' },
        h('h1', { className: 'qq-settings__title' }, '老 QQ 聊天窗'),
        h('p', { className: 'qq-settings__intro' }, '设置老 QQ 聊天窗的回复与审核提示音。改动会立即保存在本机并生效。'),
        h('section', { className: 'qq-settings__section' },
          h('h2', { className: 'qq-settings__heading' }, '消息提示音'),
          h('label', { className: 'qq-settings__check' },
            h('input', {
              type: 'checkbox',
              checked: prefs.enabled,
              onChange: (event) => update({ ...prefs, enabled: event.target.checked }),
            }),
            '启用提示音'
          ),
          h('div', { className: 'qq-settings__row' },
            h('label', { htmlFor: 'qq-sound-volume' }, '音量'),
            h('input', {
              id: 'qq-sound-volume',
              type: 'range',
              min: 0, max: 100, step: 5,
              value: prefs.volume,
              'aria-label': '提示音音量',
              onChange: (event) => update({ ...prefs, volume: Number(event.target.value) }),
            }),
            h('span', { className: 'qq-settings__value' }, prefs.volume + '%')
          ),
          h('div', { className: 'qq-settings__actions' },
            h('button', {
              type: 'button', className: 'qq-settings__button',
              onClick: () => playQqSound('incoming', { ...prefs, enabled: true }),
            }, '试听收到音'),
            h('button', {
              type: 'button', className: 'qq-settings__button',
              onClick: () => playQqSound('approval', { ...prefs, enabled: true }),
            }, '试听审核音')
          )
        ),
        h('p', { className: 'qq-settings__hint' }, '收到 DeepSeek 正式回复时是五连「滴滴滴」，等待审核时是一声老 QQ 系统消息提示音。旧版 QQ 没有单独的发送提示音，因此发送不出声。音量默认 70%。')
      )
    }




    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: 'qq-chat-sound', order: 36, label: () => '老 QQ 聊天窗',
        }, QqSoundSettings))

        ctx.effect(() => {
          const root = document.documentElement
          root.dataset.dshQqChat = ''
          const style = document.createElement('style')
          style.id = 'dsh-qq-chat-style'
          style.textContent = CSS
          document.head.append(style)
          return () => {
            style.remove()
            delete root.dataset.dshQqChat
          }
        }, 'dsh-qq-chat: styles')

        ctx.effect(() => {
          let sendIntent = false
          let awaitingTurn = null

          const noteSendIntent = () => { sendIntent = true }

          const onClick = (event) => {
            const target = event.target
            if (!(target instanceof Element)) return
            const button = target.closest('[data-composer-card] button')
            if (!button || button.disabled) return
            const label = button.getAttribute('aria-label') || ''
            if (/^(发送消息|Send message|排队发送|插话发送)$/i.test(label)) noteSendIntent()
          }
          const onKeyDown = (event) => {
            if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return
            const target = event.target
            if (!(target instanceof Element) || !target.closest('[data-composer-input]')) return
            if (!(target.textContent || '').trim()) return
            const primary = document.querySelector('[data-composer-card] button[class*="_primary"]')
            const label = primary ? (primary.getAttribute('aria-label') || '') : ''
            if (/停止|stop/i.test(label)) return
            noteSendIntent()
          }
          const seenApprovals = new Set()
          const considerApproval = (el) => {
            const key = el.getAttribute('data-approval-key')
            if (!key || seenApprovals.has(key)) return
            seenApprovals.add(key)
            playQqSound('approval')
          }

          const considerFlow = (el) => {
            const kind = el.getAttribute('data-chat-flow-kind')
            if (!kind) return
            if (kind === 'user' || kind === 'steering') {
              // Only a message we just sent may arm the incoming alert. A
              // session switch re-renders old messages through this same path
              // and must stay silent; it also clears any stale waiting turn.
              if (!sendIntent) {
                awaitingTurn = null
                return
              }
              sendIntent = false
              awaitingTurn = el.getAttribute('data-chat-turn') || ''
            } else if (kind === 'assistant-step' && el.getAttribute('data-chat-group-part') === 'response') {
              if (awaitingTurn === null) return
              const turn = el.getAttribute('data-chat-turn')
              if (turn && awaitingTurn && turn !== awaitingTurn) return
              awaitingTurn = null
              playQqSound('incoming')
            }
          }
          // A Client HMR reload in the middle of a turn loses the click/key
          // marker that normally arms the next incoming alert. If the latest
          // user/steering turn has no response in the transcript yet, restore
          // that waiting turn once on mount. (Session switches are unaffected:
          // they re-render user nodes with sendIntent false and clear it.)
          const recoverAwaitingTurn = () => {
            try {
              const flows = document.querySelectorAll('[data-chat-flow-kind]')
              let lastUser = null
              for (const flow of flows) {
                const kind = flow.getAttribute('data-chat-flow-kind')
                if (kind === 'user' || kind === 'steering') lastUser = flow
              }
              if (lastUser === null) return
              const turn = lastUser.getAttribute('data-chat-turn') || ''
              if (!turn) return
              for (const flow of flows) {
                if (flow.getAttribute('data-chat-turn') !== turn) continue
                if (flow.getAttribute('data-chat-flow-kind') === 'assistant-step' && flow.getAttribute('data-chat-group-part') === 'response') return
              }
              awaitingTurn = turn
            } catch {}
          }
          recoverAwaitingTurn()

          const observer = new MutationObserver((records) => {
            for (const record of records) {
              if (record.type === 'attributes' && record.target instanceof Element) {
                considerFlow(record.target)
                considerApproval(record.target)
              }
              for (const node of record.addedNodes) {
                if (!(node instanceof Element)) continue
                if (node.matches('[data-chat-flow-kind]')) considerFlow(node)
                for (const flow of node.querySelectorAll('[data-chat-flow-kind]')) considerFlow(flow)
                if (node.matches('[data-approval-key]')) considerApproval(node)
                for (const approval of node.querySelectorAll('[data-approval-key]')) considerApproval(approval)
              }
            }
          })
          observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-chat-group-part', 'data-approval-key'] })
          document.addEventListener('click', onClick, true)
          document.addEventListener('keydown', onKeyDown, true)
          return () => {
            observer.disconnect()
            document.removeEventListener('click', onClick, true)
            document.removeEventListener('keydown', onKeyDown, true)
          }
        }, 'dsh-qq-chat: message sounds')      },
    }
    })()

    return {
      inject: Array.from(new Set([...(xpPlugin.inject ?? []), ...(qqPlugin.inject ?? [])])),
      apply(ctx) {
        xpPlugin.apply(ctx)
        qqPlugin.apply(ctx)
      },
    }
  },
})
