import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'c:/Users/priya/Desktop/newlidzen';
const SRC_HTML = 'file:///c:/Users/priya/Desktop/newlidzen/video-src/index.html';
const OUT_DIR = path.join(ROOT, 'public', 'video');
const FRAMES_MAIN = path.join(ROOT, 'video-src', 'frames-main');
const FRAMES_LOOP = path.join(ROOT, 'video-src', 'frames-loop');
const VERIFY_DIR = path.join(ROOT, 'video-src', 'verify');
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const USER_DATA = path.join(ROOT, 'video-src', '.chrome-tmp');

for (const dir of [OUT_DIR, FRAMES_MAIN, FRAMES_LOOP, VERIFY_DIR, USER_DATA]) {
  fs.mkdirSync(dir, { recursive: true });
}

const chrome = spawn(
  CHROME_PATH,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=9229',
    `--user-data-dir=${USER_DATA}`,
    '--window-size=1920,1080',
    '--hide-scrollbars',
    SRC_HTML,
  ],
  { stdio: 'ignore' }
);

async function waitForWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9229/json');
      const pages = await res.json();
      const page = pages.find((p) => p.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();

    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          const id = nextId++;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });

    ws.addEventListener('error', reject);
  });
}

try {
  const wsUrl = await waitForWs();
  const cdp = await createCdpClient(wsUrl);

  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1920,
    height: 1080,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await new Promise((r) => setTimeout(r, 600));

  // 1. Render 900 frames (30s @ 30fps) for lidzen-main.mp4
  console.log('Rendering 900 frames for lidzen-main.mp4...');
  for (let f = 0; f < 900; f++) {
    const t = f / 30;
    await cdp.send('Runtime.evaluate', { expression: `window.renderFrame(${t.toFixed(4)})` });
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const outPath = path.join(FRAMES_MAIN, `frame-${String(f).padStart(4, '0')}.png`);
    fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
  }

  // Copy verification frames at 0s, 5s, 10s, 15s, 20s, 25s, 29s
  for (const sec of [0, 5, 10, 15, 20, 25, 29]) {
    const idx = sec * 30;
    fs.copyFileSync(
      path.join(FRAMES_MAIN, `frame-${String(idx).padStart(4, '0')}.png`),
      path.join(VERIFY_DIR, `t-${sec}s.png`)
    );
  }

  // 2. Render 180 frames (6s @ 30fps) for lidzen-loop.mp4
  console.log('Rendering 180 frames for lidzen-loop.mp4...');
  for (let f = 0; f < 180; f++) {
    const t = f / 30;
    await cdp.send('Runtime.evaluate', { expression: `window.renderLoopFrame(${t.toFixed(4)})` });
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const outPath = path.join(FRAMES_LOOP, `frame-${String(f).padStart(4, '0')}.png`);
    fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
  }

  cdp.close();
} finally {
  chrome.kill();
}

// 3. Encode MP4s & poster with ffmpeg
console.log('Encoding MP4s and poster...');
execSync(
  `ffmpeg -y -framerate 30 -i "${FRAMES_MAIN}/frame-%04d.png" -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -movflags +faststart "${OUT_DIR}/lidzen-main.mp4"`,
  { stdio: 'inherit' }
);

execSync(
  `ffmpeg -y -framerate 30 -i "${FRAMES_LOOP}/frame-%04d.png" -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -an -movflags +faststart "${OUT_DIR}/lidzen-loop.mp4"`,
  { stdio: 'inherit' }
);

execSync(
  `ffmpeg -y -i "${FRAMES_MAIN}/frame-0810.png" -q:v 2 "${OUT_DIR}/lidzen-poster.jpg"`,
  { stdio: 'inherit' }
);

// Clean up intermediate frame PNGs (keep verify/ and source files)
fs.rmSync(FRAMES_MAIN, { recursive: true, force: true });
fs.rmSync(FRAMES_LOOP, { recursive: true, force: true });
fs.rmSync(USER_DATA, { recursive: true, force: true });

console.log('Done!');
