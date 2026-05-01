# PPT-DIY

A demo presentation tool that renders slides as a web page with sequential orchestration, PPT export, and single-file HTML export capabilities.

## Features

### Sequential Slide Orchestration
Slides are organized by numbered filenames (`001-*.tsx`, `002-*.tsx`, ...) and automatically sorted at runtime using Vite's `import.meta.glob`. Add, remove, or reorder slides by simply renaming files — no routing or config changes needed.

- **Auto-discovery** — drop a new `003-*.tsx` into `frontend/src/slides/` and it appears in the deck
- **Animated transitions** — powered by Framer Motion with slide-in/out animations
- **Keyboard & click navigation** — Arrow keys, Space, Enter, or click the left/right halves of the screen
- **Fullscreen mode** — press `F` or click the fullscreen button

### PPT Export
Export the entire slide deck to `.pptx` via headless Chromium:

```bash
cd scripts/export-pptx
npm install
npm run export
```

Each slide is rendered as a full-bleed PNG at 1920×1080 and packed into a `.pptx` file. Supports light and dark themes. See [scripts/export-pptx](./scripts/export-pptx/README.md) for details.

### Single HTML Export
Bundle the entire presentation into a single self-contained HTML file for easy sharing — no server required. (Feature available / in development.)

## Project Structure

```
PPT-DIY/
├── frontend/              # Slide presentation app (React + Vite + Tailwind)
│   ├── src/
│   │   ├── slides/        # Slide components, sorted by filename
│   │   ├── components/    # UI components (Deck, Slide, ThemeToggle, etc.)
│   │   ├── hooks/         # Custom React hooks
│   │   ├── contexts/      # Deck state context
│   │   └── types/         # TypeScript type definitions
│   └── ...
├── scripts/
│   └── export-pptx/       # Offline PPT export script
└── ...
```

## Quick Start

```bash
cd frontend
npm install
npm run dev        # Start dev server
npm run build      # Build for production
```

## Tech Stack

- **React 19** + **TypeScript**
- **Tailwind CSS 4** (with dark mode)
- **Framer Motion** (slide transitions)
- **Vite** (build tool)
- **Puppeteer** + **PptxGenJS** (PPT export)

## Gallery

> Screenshots of poetry or other content can be placed here.

<!--
  Paste or upload your poetry screenshots below.
  Example:
  ![Poetry](./docs/poetry-1.png)
  ![Poetry](./docs/poetry-2.png)
-->

## License

[MIT](./LICENSE)
