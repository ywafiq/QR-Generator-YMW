import React, { useState } from 'react';
import { Clipboard, X, CheckCircle2, AlertCircle, Sparkles, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface UrlInputSectionProps {
  url: string;
  onChangeUrl: (newUrl: string) => void;
  lang: Language;
}

export const UrlInputSection: React.FC<UrlInputSectionProps> = ({
  url,
  onChangeUrl,
  lang,
}) => {
  const t = translations[lang];
  const [pasteNotice, setPasteNotice] = useState<string | null>(null);

  // Validate URL format
  const isValidUrl = (str: string): boolean => {
    if (!str || !str.trim()) return false;
    const trimmed = str.trim();
    // Allow basic common protocols or plain domains that can be formatted
    try {
      // Check standard URL
      new URL(trimmed);
      return true;
    } catch {
      // Check if it's like "example.com" or "wa.me/123"
      const domainPattern = /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}([/].*)?$/;
      return domainPattern.test(trimmed);
    }
  };

  const isFormatValid = isValidUrl(url);

  const handlePaste = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          processAndSetUrl(text.trim());
          setPasteNotice(lang === 'ar' ? 'تم اللصق من الحافظة' : 'Pasted from clipboard');
          setTimeout(() => setPasteNotice(null), 2000);
        }
      }
    } catch {
      // Clipboard access denied or unsupported
    }
  };

  const processAndSetUrl = (val: string) => {
    let cleaned = val.trim();
    // If user enters google.com without protocol, auto-complete for better scanning
    if (cleaned && !cleaned.includes('://') && !cleaned.startsWith('mailto:') && !cleaned.startsWith('tel:') && !cleaned.startsWith('WIFI:')) {
      if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(cleaned)) {
        cleaned = 'https://' + cleaned;
      }
    }
    onChangeUrl(cleaned);
  };

  const handleClear = () => {
    onChangeUrl('');
  };

  const applyPreset = (presetUrl: string) => {
    onChangeUrl(presetUrl);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label htmlFor="url-input" className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span>{t.urlInputTitle}</span>
        </label>
        {pasteNotice && (
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {pasteNotice}
          </span>
        )}
      </div>

      <div className="relative flex items-center">
        <input
          id="url-input"
          type="text"
          value={url}
          onChange={(e) => onChangeUrl(e.target.value)}
          onBlur={(e) => processAndSetUrl(e.target.value)}
          placeholder={t.urlInputPlaceholder}
          dir="ltr"
          className="w-full text-sm sm:text-base px-4 py-3.5 pr-24 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100 transition-all font-mono"
        />

        <div className={`absolute ${lang === 'ar' ? 'left-2.5' : 'right-2.5'} flex items-center gap-1.5`}>
          {url ? (
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title={t.clearButton}
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePaste}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <Clipboard className="w-3.5 h-3.5" />
              <span>{t.pasteButton}</span>
            </button>
          )}
        </div>
      </div>

      {/* URL Validation indicator */}
      {url && (
        <div className="text-xs flex items-center gap-2 pt-0.5">
          {isFormatValid ? (
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t.validUrl}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{t.invalidUrl}</span>
            </div>
          )}
        </div>
      )}

      {/* Quick Presets */}
      <div className="pt-1">
        <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.quickPresetsTitle}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('https://yoursite.com')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>{t.presetWebsite}</span>
          </button>
          <button
            type="button"
            onClick={() => applyPreset('https://wa.me/966500000000')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer"
          >
            {t.presetWhatsApp}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('https://maps.google.com/?q=24.7136,46.6753')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer"
          >
            {t.presetMaps}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('WIFI:S:MyOfficeWiFi;T:WPA;P:SecretPasscode123;;')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer"
          >
            {t.presetWifi}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('mailto:contact@company.com?subject=Inquiry')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer"
          >
            {t.presetEmail}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('https://linkedin.com/in/username')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600 transition-colors cursor-pointer"
          >
            {t.presetProfile}
          </button>
        </div>
      </div>
    </div>
  );
};
