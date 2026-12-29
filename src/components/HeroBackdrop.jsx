import { useEffect, useRef } from 'react';

/*
 * Mouse-reactive dot-matrix backdrop for the hero.
 *
 * Three layers share one canvas:
 *   1. A faint 18px dot grid with an energy field: wherever the pointer goes,
 *      nearby cells charge up, flip from dots into plus marks, glow brighter
 *      and decay slowly, leaving a trail.
 *   2. Dot-matrix artwork flanking the headline (a MacBook with equalizer
 *      bars on the left, headphones on the right), sampled from vector art at
 *      build time. Its dots are physical: the pointer pushes them away with
 *      spring physics, charges them, and turns them into glowing plus marks.
 *   3. A plus-sign corner matrix and drifting sparks, both nudged by the
 *      pointer, plus a soft spotlight glow that follows the cursor.
 *
 * Everything is drawn by hand on canvas in lidZen's periwinkle palette.
 */

const ART_W = 280;
const ART_H = 420;
const ART_STEP = 7;
const AMB_STEP = 18;
const PALETTE_SIZE = 32;
const STEP_T = 1 / 60;

function makePalette(stops) {
  return Array.from({ length: PALETTE_SIZE }, (_, i) => {
    const t = (i / (PALETTE_SIZE - 1)) * (stops.length - 1);
    const i0 = Math.floor(t);
    const i1 = Math.min(stops.length - 1, i0 + 1);
    const k = t - i0;
    const r = Math.round(stops[i0][0] + (stops[i1][0] - stops[i0][0]) * k);
    const g = Math.round(stops[i0][1] + (stops[i1][1] - stops[i0][1]) * k);
    const b = Math.round(stops[i0][2] + (stops[i1][2] - stops[i0][2]) * k);
    return `rgb(${r}, ${g}, ${b})`;
  });
}

/* Dark: deep indigo -> bright periwinkle -> near white.
 * Light: pale periwinkle -> saturated blue -> deep indigo, so highlights and
 * energised cells read as rich ink on a light surface. */
const THEMES = {
  dark: {
    palette: makePalette([
      [34, 46, 168],
      [50, 72, 228],
      [74, 98, 248],
      [116, 138, 255],
      [162, 178, 255],
      [204, 214, 255],
      [242, 245, 255],
    ]),
    ambient: (alpha) => `rgba(124, 142, 255, ${alpha.toFixed(3)})`,
    ambientAlpha: 0.13,
    spotA: 'rgba(118, 140, 255,',
    spotB: 'rgba(84, 108, 245,',
    spotAlphaA: 0.13,
    spotAlphaB: 0.055,
  },
  light: {
    palette: makePalette([
      [132, 151, 255],
      [102, 126, 255],
      [78, 104, 252],
      [58, 86, 244],
      [42, 68, 224],
      [30, 52, 190],
      [22, 38, 152],
    ]),
    ambient: (alpha) => `rgba(61, 90, 245, ${alpha.toFixed(3)})`,
    ambientAlpha: 0.2,
    spotA: 'rgba(61, 90, 245,',
    spotB: 'rgba(84, 108, 245,',
    spotAlphaA: 0.08,
    spotAlphaB: 0.03,
  },
};

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
const smooth = (t) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

function roundRectPath(g, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/* Dot-matrix source art: a MacBook with a glowing notch and equalizer bars. */
function drawMacArt(g) {
  g.save();
  g.translate(0, 36);

  // Lid body
  roundRectPath(g, 38, 44, 204, 222, 22);
  const body = g.createLinearGradient(0, 44, 0, 266);
  body.addColorStop(0, 'rgba(255,255,255,0.64)');
  body.addColorStop(0.45, 'rgba(255,255,255,0.34)');
  body.addColorStop(1, 'rgba(255,255,255,0.8)');
  g.fillStyle = body;
  g.fill();

  // Screen interior
  g.save();
  roundRectPath(g, 48, 54, 184, 202, 12);
  g.clip();
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.fillRect(48, 54, 184, 202);

  // Diagonal sheen
  g.fillStyle = 'rgba(255,255,255,0.2)';
  g.beginPath();
  g.moveTo(146, 54);
  g.lineTo(196, 54);
  g.lineTo(104, 256);
  g.lineTo(54, 256);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(210, 54);
  g.lineTo(224, 54);
  g.lineTo(132, 256);
  g.lineTo(118, 256);
  g.closePath();
  g.fill();

  // Soft glow in the lower left of the display
  const glow = g.createRadialGradient(96, 214, 6, 96, 214, 140);
  glow.addColorStop(0, 'rgba(255,255,255,0.44)');
  glow.addColorStop(0.55, 'rgba(255,255,255,0.14)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = glow;
  g.fillRect(48, 54, 184, 202);

  // Equalizer bars (now playing)
  g.fillStyle = 'rgba(255,255,255,0.97)';
  const bars = [
    [84, 30],
    [98, 58],
    [112, 42],
    [126, 76],
    [140, 52],
    [154, 68],
    [168, 38],
  ];
  for (const [bx, bh] of bars) {
    roundRectPath(g, bx, 214 - bh, 10, bh, 5);
    g.fill();
  }
  g.restore();

  // Notch: punch a hole through the top of the lid, then rim it
  const notch = () => {
    g.beginPath();
    g.moveTo(104, 40);
    g.lineTo(176, 40);
    g.lineTo(158, 62);
    g.quadraticCurveTo(154, 72, 143, 72);
    g.lineTo(137, 72);
    g.quadraticCurveTo(126, 72, 122, 62);
    g.closePath();
  };
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = '#000';
  notch();
  g.fill();
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(255,255,255,0.96)';
  g.lineWidth = 5;
  g.lineJoin = 'round';
  notch();
  g.stroke();

  // Base with the finger notch
  g.beginPath();
  g.moveTo(18, 288);
  g.quadraticCurveTo(18, 276, 32, 276);
  g.lineTo(100, 276);
  g.quadraticCurveTo(118, 276, 124, 286);
  g.lineTo(156, 286);
  g.quadraticCurveTo(162, 276, 180, 276);
  g.lineTo(248, 276);
  g.quadraticCurveTo(262, 276, 262, 288);
  g.lineTo(256, 300);
  g.quadraticCurveTo(253, 307, 240, 307);
  g.lineTo(40, 307);
  g.quadraticCurveTo(27, 307, 24, 300);
  g.closePath();
  const base = g.createLinearGradient(0, 276, 0, 307);
  base.addColorStop(0, 'rgba(255,255,255,0.95)');
  base.addColorStop(0.35, 'rgba(255,255,255,0.42)');
  base.addColorStop(1, 'rgba(255,255,255,0.72)');
  g.fillStyle = base;
  g.fill();

  g.restore();
}

/* Dot-matrix source art: over-ear headphones. */
function drawPhonesArt(g) {
  g.save();
  g.translate(0, 8);
  const cx = 140;
  const cy = 214;
  g.lineCap = 'round';

  // Headband
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineWidth = 24;
  g.beginPath();
  g.arc(cx, cy, 96, Math.PI * 1.07, Math.PI * 1.93);
  g.stroke();

  // Inner cushion
  g.strokeStyle = 'rgba(255,255,255,0.4)';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(cx, cy, 78, Math.PI * 1.14, Math.PI * 1.86);
  g.stroke();

  // Top highlight
  g.strokeStyle = 'rgba(255,255,255,0.96)';
  g.lineWidth = 9;
  g.beginPath();
  g.arc(cx, cy, 96, Math.PI * 1.24, Math.PI * 1.36);
  g.stroke();

  // Ear cups
  const cup = (side) => {
    g.save();
    g.translate(cx + side * 94, 258);
    g.rotate(side * 0.1);
    roundRectPath(g, -32, -58, 64, 116, 30);
    const shell = g.createLinearGradient(-32, -58, 32, 58);
    shell.addColorStop(0, 'rgba(255,255,255,0.76)');
    shell.addColorStop(0.5, 'rgba(255,255,255,0.46)');
    shell.addColorStop(1, 'rgba(255,255,255,0.95)');
    g.fillStyle = shell;
    g.fill();

    // Pad hole
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    roundRectPath(g, -16, -36, 32, 72, 16);
    g.fill();
    g.globalCompositeOperation = 'source-over';

    // Pad rim
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 5;
    roundRectPath(g, -16, -36, 32, 72, 16);
    g.stroke();
    g.restore();
  };
  cup(-1);
  cup(1);

  g.restore();
}

/* Rasterise a vector art function and sample it into a dot grid. */
function sampleArt(draw) {
  const c = document.createElement('canvas');
  c.width = ART_W;
  c.height = ART_H;
  const g = c.getContext('2d', { willReadFrequently: true });
  draw(g);
  const data = g.getImageData(0, 0, ART_W, ART_H).data;
  const dots = [];
  for (let gy = ART_STEP / 2; gy < ART_H; gy += ART_STEP) {
    for (let gx = ART_STEP / 2; gx < ART_W; gx += ART_STEP) {
      let sum = 0;
      let n = 0;
      for (let oy = -2; oy <= 2; oy += 2) {
        for (let ox = -2; ox <= 2; ox += 2) {
          const px = Math.round(gx + ox);
          const py = Math.round(gy + oy);
          if (px < 0 || py < 0 || px >= ART_W || py >= ART_H) continue;
          sum += data[(py * ART_W + px) * 4 + 3];
          n += 1;
        }
      }
      const lum = clamp((sum / Math.max(1, n) / 255) * 1.55, 0, 1);
      if (lum < 0.08) continue;
      dots.push({ u: gx / ART_W, v: gy / ART_H, lum });
    }
  }
  return dots;
}

function glyphPaletteIndex(lum) {
  return clamp(Math.round(3 + lum * 22), 0, 26);
}

function drawRestingGlyph(g, x, y, lum, fade, palette) {
  g.fillStyle = palette[glyphPaletteIndex(lum)];
  g.globalAlpha = (0.34 + lum * 0.56) * fade;
  if (lum < 0.28) {
    const s = 1.4 + lum * 1.6;
    g.fillRect(x - s / 2, y - s / 2, s, s);
  } else if (lum < 0.6) {
    const s = 2 + lum * 1.8;
    g.fillRect(x - s / 2, y - s / 2, s, s);
  } else if (lum < 0.84) {
    const arm = 1.7 + lum * 1.3;
    g.fillRect(x - arm, y - 0.55, arm * 2, 1.1);
    g.fillRect(x - 0.55, y - arm, 1.1, arm * 2);
  } else {
    const s = 2.2 + (lum - 0.84) * 5;
    g.fillRect(x - s / 2, y - s / 2, s, s);
  }
}

export default function HeroBackdrop({ theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const themeSpec = THEMES[theme] || THEMES.dark;
    const palette = themeSpec.palette;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = reduceQuery.matches;

    const macSource = sampleArt(drawMacArt);
    const phoneSource = sampleArt(drawPhonesArt);

    let W = 0;
    let H = 0;
    let topH = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let time = 0;
    let visible = true;

    let artScale = 0;
    let artClear = 6.6;
    let artDots = [];
    let ambientCache = null;
    let artCache = null;
    let ambCols = 0;
    let ambRows = 0;
    let ambEnergy = new Float32Array(0);
    let ambInQ = new Uint8Array(0);
    let ambActive = [];
    let plusField = [];
    let sparks = [];

    const mouse = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      vx: 0,
      vy: 0,
      power: 0,
      active: false,
    };
    let clientX = -9999;
    let clientY = -9999;

    /* ---------- Build caches ---------- */

    function buildAmbient() {
      ambCols = Math.ceil(W / AMB_STEP) + 1;
      ambRows = Math.ceil(topH / AMB_STEP) + 1;
      ambEnergy = new Float32Array(ambCols * ambRows);
      ambInQ = new Uint8Array(ambCols * ambRows);
      ambActive = [];

      ambientCache = document.createElement('canvas');
      ambientCache.width = Math.round(W * dpr);
      ambientCache.height = Math.round(topH * dpr);
      const ag = ambientCache.getContext('2d');
      ag.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let r = 0; r < ambRows; r++) {
        const y = r * AMB_STEP + AMB_STEP / 2;
        if (y > topH) continue;
        const yFade = y < topH * 0.6 ? 1 : Math.max(0, 1 - (y - topH * 0.6) / (topH * 0.4));
        if (yFade <= 0.01) continue;
        for (let c = 0; c < ambCols; c++) {
          const x = c * AMB_STEP + AMB_STEP / 2;
          if (x > W) continue;
          ag.fillStyle = themeSpec.ambient(themeSpec.ambientAlpha * yFade);
          ag.fillRect(x - 0.85, y - 0.85, 1.7, 1.7);
        }
      }
    }

    function buildArt() {
      artDots = [];
      artCache = null;
      artScale = W >= 1500 ? 1 : W >= 1280 ? 0.85 : W >= 1024 ? 0.7 : 0;
      if (artScale <= 0) return;
      const artDim = W >= 1500 ? 1 : W >= 1280 ? 0.82 : 0.72;

      const artW = ART_W * artScale;
      const artH = ART_H * artScale;
      const artLeft = Math.max(10, Math.min(30, W * 0.013));
      const artTop = 78;
      artClear = ART_STEP * artScale * 0.94;

      artCache = document.createElement('canvas');
      artCache.width = Math.round(W * dpr);
      artCache.height = Math.round(topH * dpr);
      const ac = artCache.getContext('2d');
      ac.setTransform(dpr, 0, 0, dpr, 0, 0);

      const edge = Math.max(0, (W - 1240) / 2) + 46;
      const fadeStartX = Math.max(artW * 0.34, edge - 56);
      const fadeEndX = Math.max(fadeStartX + artW * 0.42, edge + 100);

      const addLayer = (source, x0, isRight) => {
        for (let i = 0; i < source.length; i++) {
          const src = source[i];
          const x = x0 + src.u * artW;
          const y = artTop + src.v * artH;
          const inward = isRight ? x0 + artW - x : x - x0;
          if (inward >= fadeEndX) continue;
          const fade = inward <= fadeStartX ? 1 : 1 - smooth((inward - fadeStartX) / (fadeEndX - fadeStartX));
          if (fade <= 0.02) continue;
          const lum = src.lum;
          const baseAlpha = (0.34 + lum * 0.56) * fade * artDim;
          if (baseAlpha < 0.03) continue;
          drawRestingGlyph(ac, x, y, lum, fade * artDim, palette);
          artDots.push({
            bx: x,
            by: y,
            lum,
            baseIdx: glyphPaletteIndex(lum),
            baseAlpha,
            restSize: 2 + lum * 1.9,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            en: 0,
            on: false,
          });
        }
      };

      addLayer(macSource, artLeft, false);
      addLayer(phoneSource, W - artLeft - artW, true);
      ac.globalAlpha = 1;
    }

    function buildPlusField() {
      plusField = [];
      if (W < 860) return;
      const gap = 26;
      const cols = W >= 1240 ? 10 : 7;
      const rows = W >= 1240 ? 8 : 6;
      const rightPad = Math.max(20, ((W - 1240) / 2) * 0.3 + 16);
      const y0 = 96;
      const startX = W - rightPad - (cols - 1) * gap;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const fx = clamp((c + 1) / 2.4, 0, 1);
          const fy = clamp((rows - r) / 2.6, 0, 1);
          plusField.push({
            x: startX + c * gap,
            y: y0 + r * gap,
            base: 0.3 * fx * fy,
            ph: (r * 7 + c * 11) * 0.35,
          });
        }
      }
    }

    function buildSparks() {
      const count = Math.round(clamp(W / 24, 26, 68));
      sparks = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: 20 + Math.random() * (topH * 0.84),
        r: 1 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.08 + Math.random() * 0.32),
        ph: Math.random() * Math.PI * 2,
        sp: 0.006 + Math.random() * 0.012,
        a: 0.16 + Math.random() * 0.4,
        flare: Math.random() < 0.14,
        idx: 12 + Math.floor(Math.random() * 12),
      }));
    }

    function resetDynamic() {
      ambEnergy.fill(0);
      ambInQ.fill(0);
      ambActive = [];
      for (let i = 0; i < artDots.length; i++) {
        const d = artDots[i];
        d.ox = 0;
        d.oy = 0;
        d.vx = 0;
        d.vy = 0;
        d.en = 0;
        d.on = false;
      }
      mouse.power = 0;
      mouse.vx = 0;
      mouse.vy = 0;
      mouse.active = false;
    }

    function buildLayout() {
      const rect = canvas.getBoundingClientRect();
      W = Math.round(rect.width);
      H = Math.round(rect.height);
      if (W < 2 || H < 2) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      topH = Math.min(H, 840);
      buildAmbient();
      buildArt();
      buildPlusField();
      buildSparks();
      resetDynamic();
      if (reduced) render();
    }

    /* ---------- Simulation (fixed 60 Hz step) ---------- */

    function simulatePointer() {
      if (mouse.active) {
        const px = mouse.x;
        const py = mouse.y;
        mouse.x += (mouse.tx - mouse.x) * 0.24;
        mouse.y += (mouse.ty - mouse.y) * 0.24;
        mouse.vx = mouse.x - px;
        mouse.vy = mouse.y - py;
        mouse.power += (1 - mouse.power) * 0.07;
      } else {
        mouse.power += (0 - mouse.power) * 0.1;
        mouse.vx *= 0.8;
        mouse.vy *= 0.8;
        if (mouse.power < 0.002) mouse.power = 0;
      }
    }

    function simulateAmbient() {
      if (mouse.power > 0.02) {
        const R = 185;
        const R2 = R * R;
        const cMin = Math.max(0, Math.floor((mouse.x - R) / AMB_STEP));
        const cMax = Math.min(ambCols - 1, Math.ceil((mouse.x + R) / AMB_STEP));
        const rMin = Math.max(0, Math.floor((mouse.y - R) / AMB_STEP));
        const rMax = Math.min(ambRows - 1, Math.ceil((mouse.y + R) / AMB_STEP));
        for (let r = rMin; r <= rMax; r++) {
          const cy = r * AMB_STEP + AMB_STEP / 2;
          const dy = cy - mouse.y;
          const rowOff = r * ambCols;
          for (let c = cMin; c <= cMax; c++) {
            const cx = c * AMB_STEP + AMB_STEP / 2;
            const dx = cx - mouse.x;
            const d2 = dx * dx + dy * dy;
            if (d2 >= R2) continue;
            const f = 1 - Math.sqrt(d2) / R;
            const b = f * f * mouse.power;
            const id = rowOff + c;
            if (b > ambEnergy[id]) {
              ambEnergy[id] = b;
              if (!ambInQ[id]) {
                ambInQ[id] = 1;
                ambActive.push(id);
              }
            }
          }
        }
      }
      let w = 0;
      for (let i = 0; i < ambActive.length; i++) {
        const id = ambActive[i];
        const e = ambEnergy[id] * 0.9;
        if (e < 0.014) {
          ambEnergy[id] = 0;
          ambInQ[id] = 0;
          continue;
        }
        ambEnergy[id] = e;
        ambActive[w++] = id;
      }
      ambActive.length = w;
    }

    function simulateArt() {
      if (mouse.power > 0.02) {
        const R = 158;
        const R2 = R * R;
        for (let i = 0; i < artDots.length; i++) {
          const d = artDots[i];
          const dx = d.bx - mouse.x;
          const dy = d.by - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= R2) continue;
          const dist = Math.sqrt(d2) || 0.001;
          const f = 1 - dist / R;
          const f2 = f * f * mouse.power;
          if (f2 > d.en) d.en = f2;
          if (dist > 1) {
            const imp = f2 * 2.3;
            d.vx += (dx / dist) * imp + mouse.vx * f2 * 0.09;
            d.vy += (dy / dist) * imp + mouse.vy * f2 * 0.09;
          }
          d.on = true;
        }
      }
      for (let i = 0; i < artDots.length; i++) {
        const d = artDots[i];
        if (!d.on) continue;
        const ox = d.ox;
        const oy = d.oy;
        const vx = (d.vx - ox * 0.16) * 0.78;
        const vy = (d.vy - oy * 0.16) * 0.78;
        d.vx = vx;
        d.vy = vy;
        d.ox = ox + vx;
        d.oy = oy + vy;
        d.en *= 0.91;
        if (
          d.en < 0.01 &&
          Math.abs(d.ox) < 0.2 &&
          Math.abs(d.oy) < 0.2 &&
          Math.abs(vx) < 0.12 &&
          Math.abs(vy) < 0.12
        ) {
          d.ox = 0;
          d.oy = 0;
          d.vx = 0;
          d.vy = 0;
          d.en = 0;
          d.on = false;
        }
      }
    }

    function simulateSparks() {
      const hasPtr = mouse.power > 0.015;
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.ph += s.sp;
        s.x += s.vx + Math.sin(s.ph) * 0.2;
        s.y += s.vy;
        if (hasPtr) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const R = 120;
          if (d2 < R * R && d2 > 1) {
            const d = Math.sqrt(d2);
            const push = (1 - d / R) * 0.5 * mouse.power;
            s.x += (dx / d) * push + mouse.vx * 0.03 * mouse.power;
            s.y += (dy / d) * push + mouse.vy * 0.03 * mouse.power;
          }
        }
        if (s.y < 8) {
          s.y = topH * 0.86 + Math.random() * 30;
          s.x = Math.random() * W;
        }
        if (s.x < -8) s.x = W + 8;
        if (s.x > W + 8) s.x = -8;
      }
    }

    function simulate() {
      time += STEP_T;
      simulatePointer();
      simulateAmbient();
      simulateArt();
      simulateSparks();
    }

    /* ---------- Rendering ---------- */

    function render() {
      if (!ambientCache || W < 2) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const hasPtr = mouse.power > 0.015;
      const nx = hasPtr ? clamp((mouse.x - W / 2) / (W / 2), -1, 1) * mouse.power : 0;
      const ny = hasPtr ? clamp((mouse.y - topH / 2) / (topH / 2), -1, 1) * mouse.power : 0;

      ctx.save();
      ctx.translate(nx * 8, ny * 5);

      // 1. Ambient dot grid
      ctx.globalAlpha = 1;
      ctx.drawImage(ambientCache, 0, 0, W, topH);

      // 2. Ambient energy: charged cells turn into glowing plus marks
      for (let i = 0; i < ambActive.length; i++) {
        const id = ambActive[i];
        const e = ambEnergy[id];
        if (e < 0.014) continue;
        const r = (id / ambCols) | 0;
        const c = id - r * ambCols;
        const x = c * AMB_STEP + AMB_STEP / 2;
        const y = r * AMB_STEP + AMB_STEP / 2;
        if (y > topH) continue;
        ctx.globalAlpha = Math.min(0.86, e * 0.8);
        ctx.fillStyle = palette[clamp(Math.round(10 + e * 22), 0, PALETTE_SIZE - 1)];
        if (e > 0.28) {
          const arm = 1.8 + e * 3;
          ctx.fillRect(x - arm, y - 0.55, arm * 2, 1.1);
          ctx.fillRect(x - 0.55, y - arm, 1.1, arm * 2);
        } else {
          const s = 1.6 + e * 2.4;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }

      // 3. Dot-matrix artwork + energised dots
      if (artCache) {
        ctx.globalAlpha = 1;
        ctx.drawImage(artCache, 0, 0, W, topH);
        const half = artClear / 2;
        for (let i = 0; i < artDots.length; i++) {
          const d = artDots[i];
          if (!d.on) continue;
          const sx = d.bx - half;
          const sy = d.by - half;
          // Restore just the ambient layer under this dot's resting cell.
          ctx.globalAlpha = 1;
          ctx.drawImage(
            ambientCache,
            sx * dpr,
            sy * dpr,
            artClear * dpr,
            artClear * dpr,
            sx,
            sy,
            artClear,
            artClear,
          );
          const px = d.bx + d.ox;
          const py = d.by + d.oy;
          const en = d.en;
          ctx.fillStyle = palette[clamp(d.baseIdx + Math.round(en * 12) + 4, 0, PALETTE_SIZE - 1)];
          ctx.globalAlpha = Math.min(0.98, d.baseAlpha + en * 0.55 + 0.1);
          if (en > 0.28) {
            const arm = 1.9 + en * 3;
            ctx.fillRect(px - arm, py - 0.6, arm * 2, 1.2);
            ctx.fillRect(px - 0.6, py - arm, 1.2, arm * 2);
          } else {
            const s = d.restSize + en * 0.8;
            ctx.fillRect(px - s / 2, py - s / 2, s, s);
          }
        }
      }

      // 4. Corner plus matrix
      for (let i = 0; i < plusField.length; i++) {
        const p = plusField[i];
        let infl = 0;
        if (hasPtr) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const R = 140;
          if (d2 < R * R) {
            const f = 1 - Math.sqrt(d2) / R;
            infl = f * f * mouse.power;
          }
        }
        const pulse = 0.78 + 0.22 * Math.sin(time * 1.2 + p.ph);
        const alpha = Math.min(0.95, p.base * pulse + infl * 0.85);
        if (alpha < 0.015) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = palette[clamp(17 + Math.round(infl * 14), 0, PALETTE_SIZE - 1)];
        const arm = 2.6 + infl * 2.6;
        ctx.fillRect(p.x - arm, p.y - 0.65, arm * 2, 1.3);
        ctx.fillRect(p.x - 0.65, p.y - arm, 1.3, arm * 2);
      }

      // 5. Drifting sparks
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        let infl = 0;
        if (hasPtr) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const R = 110;
          if (d2 < R * R) {
            const f = 1 - Math.sqrt(d2) / R;
            infl = f * f * mouse.power;
          }
        }
        const tw = 0.62 + 0.38 * Math.sin(s.ph * 3 + s.idx);
        const alpha = Math.min(0.95, s.a * tw + infl * 0.65);
        if (alpha < 0.015) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = palette[clamp(s.idx + Math.round(infl * 12), 0, PALETTE_SIZE - 1)];
        if (s.flare) {
          const arm = 1.6 + s.r * 0.9 + infl * 2.2;
          ctx.fillRect(s.x - arm, s.y - 0.55, arm * 2, 1.1);
          ctx.fillRect(s.x - 0.55, s.y - arm, 1.1, arm * 2);
        } else {
          const sz = s.r * (1 + infl * 1.1);
          ctx.fillRect(s.x - sz / 2, s.y - sz / 2, sz, sz);
        }
      }

      // 6. Soft spotlight following the pointer
      if (hasPtr) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
        g.addColorStop(0, `${themeSpec.spotA} ${(themeSpec.spotAlphaA * mouse.power).toFixed(3)})`);
        g.addColorStop(0.5, `${themeSpec.spotB} ${(themeSpec.spotAlphaB * mouse.power).toFixed(3)})`);
        g.addColorStop(1, `${themeSpec.spotB} 0)`);
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - 200, mouse.y - 200, 400, 400);
      }

      ctx.globalAlpha = 1;
      ctx.restore();
    }

    /* ---------- Loop & events ---------- */

    function tick(now) {
      if (reduced || !visible || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      acc = Math.min(acc + dt, 0.1);
      let steps = 0;
      while (acc >= STEP_T && steps < 6) {
        simulate();
        acc -= STEP_T;
        steps += 1;
      }
      if (steps > 0) render();
    }

    function ensureLoop() {
      if (reduced || raf) return;
      if (!visible || document.hidden) return;
      last = performance.now();
      acc = 0;
      raf = requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function updatePointerFromClient() {
      if (clientX < -1000 || clientY < -1000) {
        mouse.active = false;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= topH;
      if (!inside) {
        mouse.active = false;
        return;
      }
      mouse.tx = x;
      mouse.ty = y;
      if (!mouse.active && mouse.power < 0.06) {
        mouse.x = x;
        mouse.y = y;
      }
      mouse.active = true;
    }

    const onMove = (e) => {
      if (reduced) return;
      clientX = e.clientX;
      clientY = e.clientY;
      updatePointerFromClient();
    };
    const onLeave = () => {
      mouse.active = false;
      clientX = -9999;
      clientY = -9999;
    };
    const onPointerUp = (e) => {
      if (e.pointerType !== 'mouse') {
        mouse.active = false;
      }
    };
    const onScroll = () => {
      if (mouse.active) updatePointerFromClient();
    };
    const onVisibility = () => {
      if (!document.hidden) ensureLoop();
    };
    const onReduceChange = (e) => {
      reduced = e.matches;
      if (reduced) {
        stopLoop();
        resetDynamic();
        render();
      } else {
        ensureLoop();
      }
    };

    let ro = null;
    let io = null;

    const setup = () => {
      buildLayout();
      if (reduced) {
        render();
      } else {
        ensureLoop();
      }
    };

    ro = new ResizeObserver(() => setup());
    ro.observe(canvas);

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          visible = entries[entries.length - 1].isIntersecting;
          if (visible) ensureLoop();
          else stopLoop();
        },
        { rootMargin: '80px 0px' },
      );
      io.observe(canvas);
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('blur', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onReduceChange);
    else if (reduceQuery.addListener) reduceQuery.addListener(onReduceChange);

    setup();

    return () => {
      stopLoop();
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      if (reduceQuery.removeEventListener) reduceQuery.removeEventListener('change', onReduceChange);
      else if (reduceQuery.removeListener) reduceQuery.removeListener(onReduceChange);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
