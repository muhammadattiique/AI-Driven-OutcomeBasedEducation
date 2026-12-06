import * as THREE from 'three';

const MAIN_FONT = '700 42px Inter, "Segoe UI", system-ui, sans-serif';
const SUB_FONT = '500 26px Inter, "Segoe UI", system-ui, sans-serif';

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, width, height, r);
    return;
  }
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

/**
 * Paints a crisp two-line label onto a canvas and returns a reusable texture.
 * Keeps text legible inside WebGL without pulling in a font/SDF dependency.
 */
export function makeLabelTexture({ text, subtext, dark = true, accent = '#818CF8' }) {
  const canvas = document.createElement('canvas');
  let ctx = canvas.getContext('2d');

  ctx.font = MAIN_FONT;
  let width = ctx.measureText(text).width;
  if (subtext) {
    ctx.font = SUB_FONT;
    width = Math.max(width, ctx.measureText(subtext).width);
  }

  const paddingX = 24;
  const hasSub = Boolean(subtext);
  const logicalWidth = Math.ceil(width) + paddingX * 2;
  const logicalHeight = hasSub ? 104 : 68;

  canvas.width = logicalWidth;
  canvas.height = logicalHeight;

  // Resizing reset the context, so re-read and re-apply styles.
  ctx = canvas.getContext('2d');

  ctx.fillStyle = dark ? 'rgba(13, 22, 42, 0.86)' : 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(100, 116, 139, 0.25)';
  ctx.lineWidth = 2;
  roundedRect(ctx, 1, 1, logicalWidth - 2, logicalHeight - 2, 18);
  ctx.fill();
  ctx.stroke();

  // Accent tick on the left edge.
  ctx.fillStyle = accent;
  roundedRect(ctx, 12, 18, 5, logicalHeight - 36, 3);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = MAIN_FONT;
  ctx.fillStyle = dark ? '#F1F5F9' : '#0F172A';
  ctx.fillText(text, paddingX, hasSub ? 38 : logicalHeight / 2);

  if (hasSub) {
    ctx.font = SUB_FONT;
    ctx.fillStyle = dark ? '#A5B4FC' : '#4F46E5';
    ctx.fillText(subtext, paddingX, 76);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  return { texture, aspect: logicalWidth / logicalHeight };
}

export default makeLabelTexture;
