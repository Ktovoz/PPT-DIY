<div align="center">

# PPT-DIY

**幻灯片演示工具 — 顺序编排、PPT 导出、单 HTML 导出**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

**由 [Joe Shen](https://github.com/Joeshen) · Ktovoz 创建**

[English](./README.md) · **中文**

</div>

---

## 概述

PPT-DIY 是一个基于 React 的幻灯片演示引擎，将幻灯片渲染为网页。幻灯片通过文件名自动发现，只需放入新的 `.tsx` 文件即可 —— 无需路由、无需配置。支持通过无头 Chromium 导出为 PPT，或打包为单个 HTML 文件进行分享。

---

## 特性

### 顺序编排幻灯片

幻灯片通过编号文件名（`001-*.tsx`、`002-*.tsx`、...）组织，运行时通过 Vite 的 `import.meta.glob` 自动排序。添加、删除或重排幻灯片只需重命名文件。

| 能力 | 说明 |
|---|---|
| **自动发现** | 将新的 `003-*.tsx` 放入 `frontend/src/slides/` —— 即刻生效 |
| **动画过渡** | Framer Motion 驱动的滑入/滑出动画 |
| **键盘与点击导航** | 方向键、Space、Enter，或点击屏幕左/右半区 |
| **全屏模式** | 按 `F` 或点击全屏按钮 |
| **主题切换** | 浅色/暗色模式切换，玻璃拟态效果 |

### PPT 导出

通过无头 Chromium 将整个演示导出为 `.pptx`：

```bash
cd scripts/export-pptx
npm install
npm run export
```

每张幻灯片以 1920×1080 全出血 PNG 截图，打包为 `.pptx` 文件。支持浅色和暗色主题。[了解更多 →](./scripts/export-pptx/README.md)

### 单 HTML 导出

将整个演示打包为单个自包含 HTML 文件，便于分享 —— 无需服务器。*（功能可用 / 开发中）*

---

## 项目结构

```
PPT-DIY/
├── frontend/                    # 幻灯片演示应用（React + Vite + Tailwind）
│   ├── src/
│   │   ├── slides/              # 幻灯片组件（001-*.tsx、002-*.tsx、...）
│   │   ├── components/
│   │   │   ├── deck/            # Deck、Slide、Navigator、ProgressBar 等
│   │   │   ├── liquid/          # 液态背景动画
│   │   │   └── theme/           # 主题切换
│   │   ├── hooks/               # useFullscreen、useKeyboardNav、useSlideDeck
│   │   ├── contexts/            # 演示状态上下文
│   │   ├── types/               # TypeScript 类型定义
│   │   └── lib/                 # 工具函数（cn）
│   └── ...
├── scripts/
│   └── export-pptx/             # 离线 PPT 导出工具
├── docs/
│   └── images/                  # 截图（浅色 / 暗色）
└── ...
```

---

## 快速开始

```bash
cd frontend
npm install          # 安装依赖
npm run dev          # 启动开发服务器 (http://localhost:5173)
npm run build        # 构建生产版本
```

---

## 技术栈

| 类别 | 技术 |
|---|---|
| **框架** | React 19 + TypeScript 5.8 |
| **样式** | Tailwind CSS 4（暗色模式、玻璃拟态） |
| **动画** | Framer Motion 12 |
| **构建** | Vite 6 |
| **PPT 导出** | Puppeteer + PptxGenJS |

---

## 效果展示

### 浅色模式

<p align="center">
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-29.png" width="30%" alt="浅色-1" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-47.png" width="30%" alt="浅色-2" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-52.png" width="30%" alt="浅色-3" />
</p>
<p align="center">
  <img src="./docs/images/light/Snipaste_2026-05-01_12-57-56.png" width="30%" alt="浅色-4" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-58-03.png" width="30%" alt="浅色-5" />
  <img src="./docs/images/light/Snipaste_2026-05-01_12-58-09.png" width="30%" alt="浅色-6" />
</p>

### 暗色模式

<p align="center">
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-58-40.png" width="30%" alt="暗色-1" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-58-50.png" width="30%" alt="暗色-2" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-58-55.png" width="30%" alt="暗色-3" />
</p>
<p align="center">
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-59-00.png" width="30%" alt="暗色-4" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-59-07.png" width="30%" alt="暗色-5" />
  <img src="./docs/images/dark/Snipaste_2026-05-01_12-59-13.png" width="30%" alt="暗色-6" />
</p>

---

<div align="center">

**© 2026 [Joe Shen](https://github.com/Joeshen) / Ktovoz · [MIT 许可证](./LICENSE)**

</div>
