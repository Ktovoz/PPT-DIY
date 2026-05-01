<div align="center">

# PPT-DIY

**Slide presentation tool — sequential orchestration, PPT export, single HTML export**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

**Created by [Joe Shen](https://github.com/Joeshen) · Ktovoz**

**English** · [中文](./README_CN.md)

</div>

---

## Overview

PPT-DIY is a React-based presentation engine that renders slides as a web page. Slides are auto-discovered by filename, so you just drop in new `.tsx` files — no routing, no config. Export to PPT via headless Chromium or bundle into a single HTML file for sharing.

---

## Features

### Sequential Slide Orchestration

Slides are organized by numbered filenames (`001-*.tsx`, `002-*.tsx`, ...) and automatically sorted at runtime using Vite's `import.meta.glob`. Add, remove, or reorder slides by simply renaming files.

| Capability | Description |
|---|---|
| **Auto-discovery** | Drop a new `003-*.tsx` into `frontend/src/slides/` — it appears instantly |
| **Animated transitions** | Framer Motion-powered slide-in/out animations |
| **Keyboard & click nav** | Arrow keys, Space, Enter, or click left/right halves of the screen |
| **Fullscreen mode** | Press `F` or click the fullscreen button |
| **Theming** | Light/dark mode toggle with glass morphism effects |

### PPT Export

Render the entire deck to `.pptx` via headless Chromium:

```bash
cd scripts/export-pptx
npm install
npm run export
```

Each slide is captured as a full-bleed PNG at 1920×1080 and packed into a `.pptx` file. Supports light and dark themes. [Learn more →](./scripts/export-pptx/README.md)

### Single HTML Export

Bundle the entire presentation into a single self-contained HTML file for easy sharing — no server required. *(Feature available / in development)*

---

## Project Structure

```
PPT-DIY/
├── frontend/                    # Slide presentation app (React + Vite + Tailwind)
│   ├── src/
│   │   ├── slides/              # Slide components (001-*.tsx, 002-*.tsx, ...)
│   │   ├── components/
│   │   │   ├── deck/            # Deck, Slide, Navigator, ProgressBar, etc.
│   │   │   ├── liquid/          # Liquid background blobs
│   │   │   └── theme/           # Theme toggle
│   │   ├── hooks/               # useFullscreen, useKeyboardNav, useSlideDeck
│   │   ├── contexts/            # Deck state context
│   │   ├── types/               # TypeScript definitions
│   │   └── lib/                 # Utilities (cn)
│   └── ...
├── scripts/
│   └── export-pptx/             # Offline PPT export tool
├── docs/
│   └── images/                  # Screenshots (light / dark)
└── ...
```

---

## Quick Start

```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build for production
```

---

## Tech Stack

| Category | Tech |
|---|---|
| **Framework** | React 19 + TypeScript 5.8 |
| **Styling** | Tailwind CSS 4 (dark mode, glass morphism) |
| **Animation** | Framer Motion 12 |
| **Build** | Vite 6 |
| **PPT Export** | Puppeteer + PptxGenJS |

---

## Gallery

### Light Mode

<p align="center">
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-29.png" width="30%" alt="Light-1" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-47.png" width="30%" alt="Light-2" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-52.png" width="30%" alt="Light-3" />
</p>
<p align="center">
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-56.png" width="30%" alt="Light-4" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-58-03.png" width="30%" alt="Light-5" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-58-09.png" width="30%" alt="Light-6" />
</p>

### Dark Mode

<p align="center">
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-58-40.png" width="30%" alt="Dark-1" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-58-50.png" width="30%" alt="Dark-2" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-58-55.png" width="30%" alt="Dark-3" />
</p>
<p align="center">
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-59-00.png" width="30%" alt="Dark-4" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-59-07.png" width="30%" alt="Dark-5" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-59-13.png" width="30%" alt="Dark-6" />
</p>

---

<div align="center">

**© 2026 [Joe Shen](https://github.com/Joeshen) / Ktovoz · [MIT License](./LICENSE)**

</div>
