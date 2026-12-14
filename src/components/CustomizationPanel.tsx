import React, { useRef } from 'react';
import { Palette, ShieldAlert, Sparkles, Upload, Image as ImageIcon, Sliders, Check, RefreshCw } from 'lucide-react';
import { QRConfig, Language, DotStyle, ErrorCorrectionLevel } from '../types';
import { translations } from '../translations';
import { evaluateContrast, autoFixContrast } from '../utils/contrast';
import { PRESET_PALETTES, PRESET_ICONS } from '../utils/presets';

interface CustomizationPanelProps {
  config: QRConfig;
  onChangeConfig: (newConfig: Partial<QRConfig>) => void;
  lang: Language;
}

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  config,
  onChangeConfig,
  lang,
}) => {
  const t = translations[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const contrast = evaluateContrast(config.fgColor, config.bgColor);

  const handleAutoFix = () => {
    const fixed = autoFixContrast(config.fgColor, config.bgColor);
    onChangeConfig(fixed);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeConfig({
          logo: reader.result,
          logoType: 'custom',
          errorCorrectionLevel: 'H', // boost to High for logo scannability
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const selectPresetIcon = (iconDataUri: string) => {
    onChangeConfig({
      logo: iconDataUri,
      logoType: 'preset',
      errorCorrectionLevel: 'H',
    });
  };

  const removeLogo = () => {
    onChangeConfig({
      logo: null,
      logoType: undefined,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6 pt-2">
      <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-4">
          <Palette className="w-4 h-4" />
          <span>{t.customizeTitle}</span>
        </h3>

        {/* Color Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>{t.fgColorLabel}</span>
              <span className="font-mono text-slate-400">{config.fgColor}</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={config.fgColor}
                onChange={(e) => onChangeConfig({ fgColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 bg-transparent p-0.5"
              />
              <input
                type="text"
                value={config.fgColor}
                onChange={(e) => onChangeConfig({ fgColor: e.target.value })}
                className="flex-1 text-xs font-mono px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>{t.bgColorLabel}</span>
              <span className="font-mono text-slate-400">{config.bgColor}</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={config.bgColor}
                onChange={(e) => onChangeConfig({ bgColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 bg-transparent p-0.5"
              />
              <input
                type="text"
                value={config.bgColor}
                onChange={(e) => onChangeConfig({ bgColor: e.target.value })}
                className="flex-1 text-xs font-mono px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Contrast Checker Card */}
        <div className={`p-3.5 rounded-xl border transition-colors ${
          contrast.level === 'poor'
            ? 'border-rose-300 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200'
            : contrast.level === 'warning'
            ? 'border-amber-300 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200'
            : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold">
                {contrast.level === 'poor' && <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />}
                <span>{t.contrastCheckTitle}</span>
                <span className="font-mono tabular-nums px-1.5 py-0.5 text-[11px] rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {contrast.ratio}:1
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {contrast.level === 'excellent' && t.contrastExcellent}
                {contrast.level === 'good' && t.contrastGood}
                {contrast.level === 'warning' && t.contrastWarning}
                {contrast.level === 'poor' && t.contrastPoor}
              </p>
            </div>

            {(contrast.level === 'poor' || contrast.level === 'warning') && (
              <button
                type="button"
                onClick={handleAutoFix}
                className="self-start sm:self-center flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t.autoFixContrastBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Curated Color Palettes */}
        <div className="mt-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.palettePresetsTitle}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESET_PALETTES.map((p) => {
              const isSelected = config.fgColor.toLowerCase() === p.fgColor.toLowerCase() && config.bgColor.toLowerCase() === p.bgColor.toLowerCase();
              return (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => onChangeConfig({ fgColor: p.fgColor, bgColor: p.bgColor })}
                  className={`flex items-center justify-between p-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-900 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="truncate text-slate-700 dark:text-slate-300">
                    {lang === 'ar' ? p.nameAr : p.name}
                  </span>
                  <div className="flex items-center -space-x-1 rtl:space-x-reverse shrink-0">
                    <span className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: p.fgColor }} />
                    <span className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: p.bgColor }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Module Style & Margin */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
            {t.styleTitle}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['squares', 'rounded', 'dots'] as DotStyle[]).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => onChangeConfig({ dotStyle: style })}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-colors cursor-pointer ${
                  config.dotStyle === style
                    ? 'border-slate-900 dark:border-slate-100 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {style === 'squares' && t.styleSquares}
                {style === 'rounded' && t.styleRounded}
                {style === 'dots' && t.styleDots}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Margin */}
          <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>{t.marginLabel}</span>
              <span className="font-mono tabular-nums">{config.margin}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 4].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onChangeConfig({ margin: m })}
                  className={`flex-1 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                    config.margin === m
                      ? 'border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Error correction */}
          <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>{t.errorCorrectionLabel}</span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{config.errorCorrectionLevel}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {(['L', 'M', 'Q', 'H'] as ErrorCorrectionLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeConfig({ errorCorrectionLevel: lvl })}
                  className={`flex-1 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                    config.errorCorrectionLevel === lvl
                      ? 'border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Center Logo Section */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            <span>{t.logoSectionTitle}</span>
          </label>
          {config.logo && (
            <button
              type="button"
              onClick={removeLogo}
              className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              {t.removeLogo}
            </button>
          )}
        </div>

        {/* Preset quick icons */}
        <div>
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {t.presetLogos}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={removeLogo}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                !config.logo
                  ? 'border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.noLogo}
            </button>
            {PRESET_ICONS.map((icon) => {
              const isSelected = config.logo === icon.svgDataUri;
              return (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => selectPresetIcon(icon.svgDataUri)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-slate-900 dark:border-slate-100 bg-white dark:bg-slate-800 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <img src={icon.svgDataUri} alt={icon.name} className="w-4 h-4" />
                  <span>{lang === 'ar' ? icon.nameAr : icon.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Upload */}
        <div className="p-3.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="space-y-0.5 text-center sm:text-start">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
              {t.uploadLogo}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              {t.uploadHint}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/png,image/svg+xml,image/jpeg,image/webp"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{t.uploadLogo}</span>
            </button>
          </div>
        </div>

        {/* Logo size slider */}
        {config.logo && (
          <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>{t.logoSize}</span>
              <span className="font-mono tabular-nums">{config.logoSizePercent}%</span>
            </div>
            <input
              type="range"
              min="15"
              max="28"
              value={config.logoSizePercent}
              onChange={(e) => onChangeConfig({ logoSizePercent: Number(e.target.value) })}
              className="w-full accent-slate-900 dark:accent-slate-100 cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
};
