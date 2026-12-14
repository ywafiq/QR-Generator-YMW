import React, { useRef, useEffect, useState } from 'react';
import { Download, Copy, Share2, Eye, Check, Sparkles, Smartphone } from 'lucide-react';
import { QRConfig, Language, ExportResolution } from '../types';
import { translations } from '../translations';
import { renderQRToCanvas, generateHighResPNG, generateSVGString, triggerDownload } from '../utils/qrGenerator';

interface QrPreviewCardProps {
  config: QRConfig;
  lang: Language;
  onOpenScanTester: () => void;
  onSaveToHistory: () => void;
}

export const QrPreviewCard: React.FC<QrPreviewCardProps> = ({
  config,
  lang,
  onOpenScanTester,
  onSaveToHistory,
}) => {
  const t = translations[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [resolution, setResolution] = useState<ExportResolution>(1024);
  const [copiedImage, setCopiedImage] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [shareNotice, setShareNotice] = useState<string | null>(null);

  // Render QR code to canvas whenever config changes
  useEffect(() => {
    let isMounted = true;
    if (canvasRef.current) {
      setIsGenerating(true);
      renderQRToCanvas(canvasRef.current, config, 600).then(() => {
        if (isMounted) {
          setIsGenerating(false);
          // auto save to history when URL is valid and non-empty
          if (config.url && config.url.trim().length > 4) {
            onSaveToHistory();
          }
        }
      });
    }
    return () => {
      isMounted = false;
    };
  }, [
    config.url,
    config.fgColor,
    config.bgColor,
    config.dotStyle,
    config.errorCorrectionLevel,
    config.margin,
    config.logo,
    config.logoSizePercent,
  ]);

  const handleDownloadPNG = async () => {
    if (!config.url) return;
    const dataUrl = await generateHighResPNG(config, resolution);
    const filename = `qrcode-${resolution}px-${Date.now()}.png`;
    triggerDownload(dataUrl, filename, true);
  };

  const handleDownloadSVG = () => {
    if (!config.url) return;
    const svgContent = generateSVGString(config);
    const filename = `qrcode-vector-${Date.now()}.svg`;
    triggerDownload(svgContent, filename, false);
  };

  const handleCopyImage = async () => {
    if (!canvasRef.current || !config.url) return;

    try {
      canvasRef.current.toBlob(async (blob) => {
        if (!blob) return;
        try {
          const item = new ClipboardItem({ 'image/png': blob });
          await navigator.clipboard.write([item]);
          setCopiedImage(true);
          setTimeout(() => setCopiedImage(false), 2200);
        } catch {
          // Fallback if writing blob directly fails
        }
      });
    } catch {
      // Not supported
    }
  };

  const handleCopyUrl = async () => {
    if (!config.url) return;
    try {
      await navigator.clipboard.writeText(config.url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleShare = async () => {
    if (!config.url) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'QR Code',
          text: config.url,
          url: config.url,
        });
      } catch {
        // User canceled
      }
    } else {
      // Fallback
      handleCopyUrl();
      setShareNotice(t.shareError);
      setTimeout(() => setShareNotice(null), 3000);
    }
  };

  return (
    <div className="sticky top-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span>{t.previewTitle}</span>
        </h3>
        <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
          {t.previewBadgeInstant}
        </span>
      </div>

      {/* QR Code Canvas Container */}
      <div className="relative w-full aspect-square max-w-[340px] rounded-xl border border-slate-100 dark:border-slate-800/80 p-4 flex items-center justify-center transition-colors bg-slate-50/50 dark:bg-slate-950/40">
        <canvas
          ref={canvasRef}
          className="w-full h-full max-w-[300px] max-h-[300px] object-contain rounded-lg shadow-xs"
        />

        {!config.url && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 dark:bg-slate-900/90 rounded-xl p-6 text-center backdrop-blur-xs">
            <Smartphone className="w-8 h-8 text-slate-400 mb-2" />
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {lang === 'ar' ? 'أدخل رابطاً لعرض الرمز فوراً' : 'Enter a URL to see the QR code'}
            </p>
          </div>
        )}
      </div>

      {/* Verification simulator button */}
      <div className="w-full mt-4">
        <button
          type="button"
          onClick={onOpenScanTester}
          disabled={!config.url}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{t.scanTesterBtn}</span>
        </button>
      </div>

      {/* Export resolution selector */}
      <div className="w-full mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
          <span>{t.resolutionLabel}</span>
          <span className="font-mono text-slate-400">{resolution}x{resolution}px</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {([512, 1024, 2048] as ExportResolution[]).map((res) => (
            <button
              key={res}
              type="button"
              onClick={() => setResolution(res)}
              className={`py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                resolution === res
                  ? 'border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {res === 512 && (lang === 'ar' ? '512 (عادي)' : '512px')}
              {res === 1024 && (lang === 'ar' ? '1024 (HD)' : '1024px')}
              {res === 2048 && (lang === 'ar' ? '2048 (طباعة)' : '2048px')}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Download CTAs */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
        <button
          type="button"
          onClick={handleDownloadPNG}
          disabled={!config.url}
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{t.downloadPng}</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadSVG}
          disabled={!config.url}
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{t.downloadSvg}</span>
        </button>
      </div>

      {/* Utility Actions: Copy Image, Copy URL, Share */}
      <div className="w-full flex items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={handleCopyImage}
          disabled={!config.url}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title={t.copyImage}
        >
          {copiedImage ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedImage ? t.copyImageSuccess : t.copyImage}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          disabled={!config.url}
          className="flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title={t.shareQr}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{t.shareQr}</span>
        </button>
      </div>

      {shareNotice && (
        <span className="text-[11px] text-amber-600 dark:text-amber-400 mt-2">
          {shareNotice}
        </span>
      )}
    </div>
  );
};
