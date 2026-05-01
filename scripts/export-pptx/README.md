# export-pptx

Offline script that renders every slide with headless Chromium and packs the screenshots into `.pptx` files — one for light theme, one for dark theme.

This tool lives outside of `frontend/` on purpose: Puppeteer ships a bundled Chromium (~hundreds of MB) and has no business polluting the frontend dependency tree.

## Prerequisites

- Node.js 18+
- A locally installed Chromium-family browser (Chrome / Edge / Chromium / Brave / Arc) — the script uses whichever it finds, no download needed
- The frontend must have been built at least once: `cd ../../frontend && npm install && npm run build`

## Install

```bash
cd scripts/export-pptx
npm install
```

This uses `puppeteer-core`, which does **not** bundle a Chromium binary. Installation is fast and lightweight.

If the script can't auto-detect your browser, override it:

```bash
PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run export
# or
node export.mjs --browser="/path/to/chrome"
```

## Usage

```bash
# Export both themes (default)
npm run export

# Only one theme
npm run export:light
npm run export:dark
```

Output goes to `scripts/export-pptx/dist/`:

- `ppt-light.pptx`
- `ppt-dark.pptx`

Each slide is rendered at 1920×1080 and placed full-bleed on a 16:9 slide.

## How it works

1. Spins up a static server pointing at `frontend/dist/`.
2. Launches headless Chromium at 1920×1080.
3. For each theme, pre-seeds `localStorage['ppt-theme']` and the `.dark` class on `<html>` before page load, so we never touch the UI toggle.
4. Injects CSS that zeros all animation/transition durations, so screenshots are deterministic.
5. Counts slides by reading `frontend/src/slides/[0-9][0-9][0-9]-*.tsx` filenames — same regex as the runtime `import.meta.glob`.
6. Walks the deck via `ArrowRight` keypresses (handled by `useKeyboardNav`).
7. Composes a `.pptx` with `pptxgenjs`, one PNG per slide, full-bleed.

## Flags

| Flag | Default | Description |
|---|---|---|
| `--theme=<light\|dark\|both>` | `both` | Which theme(s) to render. |
| `--width=<px>` | `1920` | Viewport width. |
| `--height=<px>` | `1080` | Viewport height. |
| `--settle=<ms>` | `150` | Extra wait after each page advance (safety margin for animations). |
| `--out=<dir>` | `./dist` | Output directory. |
| `--browser=<path>` | auto | Override browser executable path. Same as `PUPPETEER_EXECUTABLE_PATH`. |

Example:

```bash
node export.mjs --theme=dark --width=2560 --height=1440
```
