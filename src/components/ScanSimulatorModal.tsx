import React from 'react';
import { X, ExternalLink, Smartphone, CheckCircle, ShieldCheck } from 'lucide-react';
import { QRConfig, Language } from '../types';
import { translations } from '../translations';

interface ScanSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: QRConfig;
  lang: Language;
}

export const ScanSimulatorModal: React.FC<ScanSimulatorModalProps> = ({
  isOpen,
  onClose,
  config,
  lang,
}) => {
  const t = translations[lang];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
            <Smartphone className="w-4 h-4" />
            <span>{t.scannerModalTitle}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          {t.scannerModalDesc}
        </p>

        {/* Realistic Mobile Viewfinder Simulation */}
        <div className="mt-4 p-4 rounded-xl bg-slate-950 text-white flex flex-col items-center justify-center relative overflow-hidden">
          {/* Top Camera Notch */}
          <div className="w-20 h-3 rounded-full bg-slate-800 mb-4" />

          {/* Viewfinder Target Box */}
          <div className="relative w-48 h-48 rounded-xl border-2 border-dashed border-emerald-400/80 p-2 flex items-center justify-center">
            {/* Corner Marks */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />

            {/* Subtle animated scan beam */}
            <div className="absolute inset-x-0 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_#34d399]" />

            <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-1 bg-slate-900/90 px-2 py-1 rounded">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>QR Code Detected</span>
            </div>
          </div>

          {/* Scanned Card Floating Bubble */}
          <div className="w-full mt-4 bg-slate-900/95 border border-slate-800 rounded-xl p-3 text-start space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
              {t.scannedContent}
            </span>
            <span className="text-xs font-mono text-emerald-400 truncate block font-bold" dir="ltr">
              {config.url}
            </span>
          </div>
        </div>

        {/* Action Link Button */}
        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <a
            href={config.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <span>{t.testLinkBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="py-2 px-4 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {t.closeModal}
          </button>
        </div>
      </div>
    </div>
  );
};
