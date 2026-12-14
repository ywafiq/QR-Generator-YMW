/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UrlInputSection } from './components/UrlInputSection';
import { CustomizationPanel } from './components/CustomizationPanel';
import { QrPreviewCard } from './components/QrPreviewCard';
import { HistorySection } from './components/HistorySection';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { ScanSimulatorModal } from './components/ScanSimulatorModal';
import { QRConfig, Language, QRHistoryItem } from './types';
import { translations } from './translations';
import { getSavedHistory, saveHistoryItem, deleteHistoryItem, clearAllHistory } from './utils/storage';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [config, setConfig] = useState<QRConfig>({
    url: 'https://example.com',
    fgColor: '#0f172a',
    bgColor: '#ffffff',
    errorCorrectionLevel: 'M',
    margin: 2,
    dotStyle: 'squares',
    logo: null,
    logoType: undefined,
    logoSizePercent: 22,
  });

  const [history, setHistory] = useState<QRHistoryItem[]>([]);
  const [isScanTesterOpen, setIsScanTesterOpen] = useState(false);

  // Sync dark class with document element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Sync lang & dir attribute
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }, [lang]);

  // Load history on mount
  useEffect(() => {
    const saved = getSavedHistory();
    setHistory(saved);
  }, []);

  const handleConfigChange = (newValues: Partial<QRConfig>) => {
    setConfig((prev) => ({ ...prev, ...newValues }));
  };

  const handleSaveToHistory = () => {
    if (!config.url || !config.url.trim()) return;
    const updated = saveHistoryItem({
      url: config.url.trim(),
      fgColor: config.fgColor,
      bgColor: config.bgColor,
      hasLogo: Boolean(config.logo),
      logo: config.logo,
    });
    setHistory(updated);
  };

  const handleSelectHistoryItem = (item: QRHistoryItem) => {
    setConfig((prev) => ({
      ...prev,
      url: item.url,
      fgColor: item.fgColor,
      bgColor: item.bgColor,
      logo: item.logo || null,
      errorCorrectionLevel: item.hasLogo ? 'H' : 'M',
    }));
    // Smooth scroll to generator
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = deleteHistoryItem(id);
    setHistory(updated);
  };

  const handleClearHistory = () => {
    clearAllHistory();
    setHistory([]);
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar Navigation */}
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Hero Section */}
        <div id="generator" className="scroll-mt-20 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.appTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            {t.appSubtitle}
          </p>
        </div>

        {/* Core Generator Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols on Desktop) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-xs space-y-6">
            {/* Step 1: URL Input & Validation */}
            <UrlInputSection
              url={config.url}
              onChangeUrl={(url) => handleConfigChange({ url })}
              lang={lang}
            />

            {/* Step 2: Customization (Colors, Contrast, Logo, Style) */}
            <CustomizationPanel
              config={config}
              onChangeConfig={handleConfigChange}
              lang={lang}
            />
          </div>

          {/* Preview & Download Sticky Column (5 cols on Desktop) */}
          <div className="lg:col-span-5">
            <QrPreviewCard
              config={config}
              lang={lang}
              onOpenScanTester={() => setIsScanTesterOpen(true)}
              onSaveToHistory={handleSaveToHistory}
            />
          </div>
        </div>

        {/* Local History Section */}
        <HistorySection
          history={history}
          lang={lang}
          onSelectHistoryItem={handleSelectHistoryItem}
          onDeleteItem={handleDeleteHistoryItem}
          onClearHistory={handleClearHistory}
        />

        {/* Features & Technical FAQ Showcase */}
        <FeaturesShowcase lang={lang} />
      </main>

      {/* Realistic Scan Simulator Modal */}
      <ScanSimulatorModal
        isOpen={isScanTesterOpen}
        onClose={() => setIsScanTesterOpen(false)}
        config={config}
        lang={lang}
      />

      {/* Footer adhering to Zero-Slop Anti-Engine rules */}
      <footer className="border-t border-slate-200 dark:border-slate-800 mt-20 py-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-start">
            <p className="font-semibold text-slate-700 dark:text-slate-300">
              {t.footerCreator}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 font-mono tabular-nums" dir="ltr">
              <a
                href="mailto:ywafiq@gmail.com"
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors underline-offset-4 hover:underline"
              >
                ywafiq@gmail.com
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href="tel:01500028904"
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors underline-offset-4 hover:underline"
              >
                01500028904
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
            <p>{t.footerRights}</p>
            <p className="text-slate-400 dark:text-slate-500">{t.footerTagline}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
