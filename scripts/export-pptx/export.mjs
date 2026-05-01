#!/usr/bin/env node
/**
 * Export every slide to .pptx (light + dark themes) using headless Chromium.
 *
 * Run:  node export.mjs [--theme=light|dark|both] [--width=1920] [--height=1080]
 *                      [--settle=150] [--out=./dist]
 */
import { createServer } from 'node:http';
import { execSync } from 'node:child_process';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { existsSync, mkdtempSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import PptxGenJS from 'pptxgenjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..', '..');
const FRONTEND_DIST = resolve(REPO_ROOT, 'frontend', 'dist');
const SLIDES_DIR = resolve(REPO_ROOT, 'frontend', 'src', 'slides');
const SLIDE_FILENAME_RE = /^\d{3}-.+\.tsx$/;

// ---------- CLI args ----------
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? 'true'];
  }),
);

const THEME = args.theme ?? 'both'; // light | dark | both
const WIDTH = Number(args.width ?? 1920);
const HEIGHT = Number(args.height ?? 1080);
const SETTLE_MS = Number(args.settle ?? 1000);
const OUT_DIR = resolve(__dirname, args.out ?? 'dist');

// ---------- helpers ----------
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
};

function log(msg) {
  console.log(`[export] ${msg}`);
}

function die(msg, code = 1) {
  console.error(`[export] ERROR: ${msg}`);
  process.exit(code);
}

/**
 * Find a locally installed Chromium-family browser.
 * We use puppeteer-core (no bundled Chromium) and rely on whatever the user
 * already has. Priority: env override > Chrome > Edge > Chromium > Brave > Arc.
 */
function findLocalBrowser() {
  const envPath = process.env.PUPPETEER_EXECUTABLE_PATH || args.browser;
  const candidates = [
    envPath,
    // macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    '/Applications/Arc.app/Contents/MacOS/Arc',
    // Linux
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
    // Windows
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);

  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return null;
}

async function startStaticServer(rootDir) {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
      let filePath = join(rootDir, urlPath);
      // SPA fallback: if the path has no extension, serve index.html
      if (!extname(filePath) || !existsSync(filePath)) {
        filePath = join(rootDir, 'index.html');
      }
      const data = await readFile(filePath);
      const mime = MIME[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
      res.end(data);
    } catch (err) {
      res.writeHead(404);
      res.end(`Not found: ${req.url}\n${err?.message ?? ''}`);
    }
  });

  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  return { server, url: `http://127.0.0.1:${port}` };
}

async function countSlides() {
  const entries = await readdir(SLIDES_DIR);
  const slides = entries.filter((f) => SLIDE_FILENAME_RE.test(f)).sort();
  if (slides.length === 0) die(`No slides matched in ${SLIDES_DIR}`);
  log(`Found ${slides.length} slide(s): ${slides.join(', ')}`);
  return slides.length;
}

async function renderTheme(browser, baseUrl, theme, slideCount) {
  log(`→ rendering theme="${theme}"`);

  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });

  // Pre-seed storage + <html class> BEFORE any app script runs.
  // The app's ThemeToggle reads ppt-theme from localStorage on mount, so this is
  // the cleanest way to pin the theme without touching the UI button.
  await page.evaluateOnNewDocument((t) => {
    try {
      localStorage.setItem('ppt-theme', t);
    } catch {}
    const apply = () => {
      const el = document.documentElement;
      if (t === 'dark') el.classList.add('dark');
      else el.classList.remove('dark');
    };
    // Run immediately and again once <html> exists.
    if (document.documentElement) apply();
    new MutationObserver(apply).observe(document, { childList: true, subtree: true });
  }, theme);

  await page.goto(baseUrl, { waitUntil: 'networkidle0', timeout: 30_000 });

  // Disable all animations/transitions so every screenshot is a settled final frame.
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
    `,
  });

  // Wait for webfonts to finish loading so text doesn't fall back mid-screenshot.
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  });

  const tmpDir = mkdtempSync(join(tmpdir(), 'ppt-export-'));
  const shots = [];
  for (let i = 0; i < slideCount; i++) {
    await new Promise((r) => setTimeout(r, SETTLE_MS));
    const filePath = join(tmpDir, `slide-${String(i + 1).padStart(3, '0')}.png`);
    const buf = await page.screenshot({ type: 'png', fullPage: false });
    await writeFile(filePath, buf);
    shots.push(filePath);
    log(`  slide ${i + 1}/${slideCount} captured → ${filePath}`);
    if (i < slideCount - 1) {
      await page.keyboard.press('ArrowRight');
    }
  }

  await page.close();
  return shots;
}

async function buildPptx(shots, outPath, theme) {
  const pptx = new PptxGenJS();
  // 16:9 widescreen, matches our 1920x1080 capture aspect ratio.
  pptx.layout = 'LAYOUT_WIDE'; // 13.333" x 7.5" = 16:9
  pptx.title = `PPT (${theme})`;

  for (const pngPath of shots) {
    const slide = pptx.addSlide();
    slide.background = { color: theme === 'dark' ? '000000' : 'FFFFFF' };
    slide.addImage({
      path: pngPath,
      x: 0,
      y: 0,
      w: '100%',
      h: '100%',
    });
  }

  await pptx.writeFile({ fileName: outPath });
  log(`✓ wrote ${outPath}`);
}

// ---------- main ----------
async function main() {
  log('building frontend...');
  try {
    execSync('npm run build', { cwd: resolve(REPO_ROOT, 'frontend'), stdio: 'inherit' });
  } catch {
    die('frontend build failed');
  }

  if (!existsSync(FRONTEND_DIST) || !existsSync(join(FRONTEND_DIST, 'index.html'))) {
    die(`frontend/dist not found after build`);
  }

  const themes = THEME === 'both' ? ['light', 'dark'] : [THEME];
  if (!themes.every((t) => t === 'light' || t === 'dark')) {
    die(`--theme must be light, dark, or both (got "${THEME}")`);
  }

  await mkdir(OUT_DIR, { recursive: true });

  const slideCount = await countSlides();

  const { server, url } = await startStaticServer(FRONTEND_DIST);
  log(`static server at ${url}`);

  const executablePath = findLocalBrowser();
  if (!executablePath) {
    die(
      'No local Chrome/Edge/Chromium found.\n' +
        '  Set PUPPETEER_EXECUTABLE_PATH=/path/to/chrome or pass --browser=/path/to/chrome',
    );
  }
  log(`using browser: ${executablePath}`);

  const browser = await puppeteer.launch({
    headless: true,
    executablePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage', `--window-size=${WIDTH},${HEIGHT}`],
  });

  try {
    for (const theme of themes) {
      const shots = await renderTheme(browser, url, theme, slideCount);
      const outPath = resolve(OUT_DIR, `ppt-${theme}.pptx`);
      await buildPptx(shots, outPath, theme);
    }
  } finally {
    await browser.close();
    await new Promise((r) => server.close(r));
  }

  log('done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
