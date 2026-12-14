import QRCode from 'qrcode';
import { QRConfig } from '../types';

/**
 * Draws QR code with styling and optional logo onto an HTMLCanvasElement
 */
export async function renderQRToCanvas(
  canvas: HTMLCanvasElement,
  config: QRConfig,
  targetSize: number = 600
): Promise<void> {
  const { url, fgColor, bgColor, errorCorrectionLevel, margin, dotStyle, logo, logoSizePercent } = config;

  if (!url || !url.trim()) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      canvas.width = targetSize;
      canvas.height = targetSize;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, targetSize, targetSize);
    }
    return;
  }

  // Generate QR data matrix
  const qrData = QRCode.create(url, {
    errorCorrectionLevel: logo ? 'H' : errorCorrectionLevel,
  });

  const moduleCount = qrData.modules.size;
  const totalModules = moduleCount + margin * 2;
  const cellSize = targetSize / totalModules;

  canvas.width = targetSize;
  canvas.height = targetSize;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, targetSize, targetSize);

  // Check if cell is in one of the 3 position finder patterns (top-left, top-right, bottom-left)
  const isFinderPattern = (r: number, c: number): boolean => {
    // 7x7 corner finders
    const isTopLeft = r < 7 && c < 7;
    const isTopRight = r < 7 && c >= moduleCount - 7;
    const isBottomLeft = r >= moduleCount - 7 && c < 7;
    return isTopLeft || isTopRight || isBottomLeft;
  };

  // Draw modules
  ctx.fillStyle = fgColor;

  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      const isDark = qrData.modules.get(r, c);
      if (!isDark) continue;

      const x = (c + margin) * cellSize;
      const y = (r + margin) * cellSize;

      const inFinder = isFinderPattern(r, c);

      if (inFinder || dotStyle === 'squares') {
        // Crisp squares
        ctx.fillRect(x, y, cellSize + 0.1, cellSize + 0.1);
      } else if (dotStyle === 'dots') {
        // Circular dots
        ctx.beginPath();
        const radius = cellSize * 0.44;
        ctx.arc(x + cellSize / 2, y + cellSize / 2, radius, 0, Math.PI * 2);
        ctx.fill();
      } else if (dotStyle === 'rounded') {
        // Soft rounded modules
        const rad = cellSize * 0.3;
        ctx.beginPath();
        ctx.roundRect(x, y, cellSize + 0.1, cellSize + 0.1, rad);
        ctx.fill();
      }
    }
  }

  // Draw Logo in Center if provided
  if (logo) {
    await drawLogoOnCanvas(ctx, targetSize, logo, logoSizePercent, bgColor);
  }
}

/**
 * Draws center logo on top of canvas with background padding
 */
function drawLogoOnCanvas(
  ctx: CanvasRenderingContext2D,
  canvasSize: number,
  logoSrc: string,
  logoSizePercent: number,
  bgColor: string
): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const sizeRatio = Math.max(0.15, Math.min(0.28, logoSizePercent / 100));
      const logoSize = canvasSize * sizeRatio;
      const padding = logoSize * 0.18;
      const totalBoxSize = logoSize + padding * 2;
      const center = canvasSize / 2;

      // Draw background cutout badge
      ctx.save();
      ctx.fillStyle = bgColor === '#ffffff' ? '#ffffff' : '#ffffff'; // clean white contrast badge
      ctx.shadowColor = 'rgba(0,0,0,0.12)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 2;

      const boxX = center - totalBoxSize / 2;
      const boxY = center - totalBoxSize / 2;
      const cornerRadius = totalBoxSize * 0.22;

      ctx.beginPath();
      ctx.roundRect(boxX, boxY, totalBoxSize, totalBoxSize, cornerRadius);
      ctx.fill();
      ctx.restore();

      // Subtle border for definition
      ctx.strokeStyle = 'rgba(0,0,0,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw image
      ctx.drawImage(img, center - logoSize / 2, center - logoSize / 2, logoSize, logoSize);
      resolve();
    };
    img.onerror = () => {
      resolve();
    };
    img.src = logoSrc;
  });
}

/**
 * Generates high-res PNG Data URL for download
 */
export async function generateHighResPNG(config: QRConfig, resolution: number = 1024): Promise<string> {
  const offscreenCanvas = document.createElement('canvas');
  await renderQRToCanvas(offscreenCanvas, config, resolution);
  return offscreenCanvas.toDataURL('image/png');
}

/**
 * Generates an SVG string representation of the QR code
 */
export function generateSVGString(config: QRConfig): string {
  const { url, fgColor, bgColor, errorCorrectionLevel, margin, dotStyle, logo, logoSizePercent } = config;

  if (!url || !url.trim()) return '';

  const qrData = QRCode.create(url, {
    errorCorrectionLevel: logo ? 'H' : errorCorrectionLevel,
  });

  const moduleCount = qrData.modules.size;
  const totalSize = moduleCount + margin * 2;
  const cellSize = 10;
  const viewBoxSize = totalSize * cellSize;

  const isFinderPattern = (r: number, c: number): boolean => {
    const isTopLeft = r < 7 && c < 7;
    const isTopRight = r < 7 && c >= moduleCount - 7;
    const isBottomLeft = r >= moduleCount - 7 && c < 7;
    return isTopLeft || isTopRight || isBottomLeft;
  };

  let shapes = '';

  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      if (!qrData.modules.get(r, c)) continue;

      const x = (c + margin) * cellSize;
      const y = (r + margin) * cellSize;
      const inFinder = isFinderPattern(r, c);

      if (inFinder || dotStyle === 'squares') {
        shapes += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${fgColor}" />`;
      } else if (dotStyle === 'dots') {
        const cx = x + cellSize / 2;
        const cy = y + cellSize / 2;
        const radius = cellSize * 0.44;
        shapes += `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fgColor}" />`;
      } else if (dotStyle === 'rounded') {
        const rx = cellSize * 0.3;
        shapes += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="${rx}" fill="${fgColor}" />`;
      }
    }
  }

  let logoSvg = '';
  if (logo) {
    const sizeRatio = Math.max(0.15, Math.min(0.28, logoSizePercent / 100));
    const logoSize = viewBoxSize * sizeRatio;
    const padding = logoSize * 0.18;
    const boxSize = logoSize + padding * 2;
    const boxX = (viewBoxSize - boxSize) / 2;
    const boxY = (viewBoxSize - boxSize) / 2;
    const imgX = (viewBoxSize - logoSize) / 2;
    const imgY = (viewBoxSize - logoSize) / 2;

    logoSvg = `
      <rect x="${boxX}" y="${boxY}" width="${boxSize}" height="${boxSize}" rx="${boxSize * 0.22}" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))" />
      <image href="${logo}" x="${imgX}" y="${imgY}" width="${logoSize}" height="${logoSize}" preserveAspectRatio="xMidYMid meet" />
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${viewBoxSize} ${viewBoxSize}" width="100%" height="100%">
  <rect width="100%" height="100%" fill="${bgColor}" />
  ${shapes}
  ${logoSvg}
</svg>`;
}

/**
 * Triggers browser download of a file
 */
export function triggerDownload(content: string, filename: string, isDataUrl = false) {
  const link = document.createElement('a');
  link.download = filename;

  if (isDataUrl) {
    link.href = content;
  } else {
    const blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
    link.href = URL.createObjectURL(blob);
  }

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
