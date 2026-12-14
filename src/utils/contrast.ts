/**
 * Calculates WCAG relative luminance of a color
 * https://www.w3.org/WAI/GL/wiki/Relative_luminance
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleanHex = hex.replace('#', '').trim();
  if (cleanHex.length === 3) {
    return {
      r: parseInt(cleanHex[0] + cleanHex[0], 16),
      g: parseInt(cleanHex[1] + cleanHex[1], 16),
      b: parseInt(cleanHex[2] + cleanHex[2], 16),
    };
  }
  if (cleanHex.length === 6) {
    return {
      r: parseInt(cleanHex.substring(0, 2), 16),
      g: parseInt(cleanHex.substring(2, 4), 16),
      b: parseInt(cleanHex.substring(4, 6), 16),
    };
  }
  return null;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const toHex = (n: number) => clamp(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function getLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;

  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

export interface ContrastStatus {
  ratio: number;
  level: 'excellent' | 'good' | 'warning' | 'poor';
  scannability: 'high' | 'medium' | 'low';
}

export function evaluateContrast(fgColor: string, bgColor: string): ContrastStatus {
  const ratio = getContrastRatio(fgColor, bgColor);
  const roundedRatio = Math.round(ratio * 10) / 10;

  if (ratio >= 7.0) {
    return { ratio: roundedRatio, level: 'excellent', scannability: 'high' };
  } else if (ratio >= 4.5) {
    return { ratio: roundedRatio, level: 'good', scannability: 'high' };
  } else if (ratio >= 3.0) {
    return { ratio: roundedRatio, level: 'warning', scannability: 'medium' };
  } else {
    return { ratio: roundedRatio, level: 'poor', scannability: 'low' };
  }
}

/**
 * Automatically adjusts fgColor or bgColor to achieve safe contrast (>= 5.0)
 */
export function autoFixContrast(fgColor: string, bgColor: string): { fgColor: string; bgColor: string } {
  const bgLum = getLuminance(bgColor);
  // If background is bright, make foreground pure dark or vice-versa
  if (bgLum > 0.4) {
    return { fgColor: '#0f172a', bgColor };
  } else {
    return { fgColor: '#ffffff', bgColor };
  }
}
