export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type DotStyle = 'squares' | 'dots' | 'rounded';

export interface QRConfig {
  url: string;
  fgColor: string;
  bgColor: string;
  errorCorrectionLevel: ErrorCorrectionLevel;
  margin: number;
  dotStyle: DotStyle;
  logo: string | null; // Data URL or preset key
  logoType?: 'preset' | 'custom';
  logoSizePercent: number; // 15 - 30
}

export interface QRHistoryItem {
  id: string;
  url: string;
  title?: string;
  createdAt: number;
  fgColor: string;
  bgColor: string;
  hasLogo: boolean;
  logo?: string | null;
}

export type ExportFormat = 'png' | 'svg';
export type ExportResolution = 512 | 1024 | 2048;

export type Language = 'ar' | 'en';
