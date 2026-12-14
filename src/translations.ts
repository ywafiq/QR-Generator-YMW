export const translations = {
  ar: {
    appTitle: 'مولد رموز QR الفوري والمجاني',
    appSubtitle: 'أداة سريعة، خفيفة، وآمنة 100% لتحويل أي رابط إلكتروني إلى رمز استجابة سريعة QR Code عالي الجودة للتحميل والمشاركة مجاناً.',
    navGenerator: 'المولد الفوري',
    navFeatures: 'المميزات',
    navHistory: 'سجل الروابط',
    navFaq: 'الأسئلة الشائعة',
    themeToggle: 'تغيير المظهر',
    langToggle: 'English',
    
    // URL input
    urlInputTitle: '1. أدخل الرابط الإلكتروني',
    urlInputPlaceholder: 'https://example.com أو اكتب رابط موقعك، صفحتك، أو متجرك...',
    pasteButton: 'لصق من الحافظة',
    clearButton: 'مسح',
    validUrl: 'رابط صحيح وجاهز للتوليد',
    invalidUrl: 'يرجى إدخال رابط إلكتروني سليم (مثال: https://mysite.com)',
    autoFixedProtocol: 'تم ضبط بادئة https:// تلقائياً لضمان الفتح المباشر عند المسح',
    
    // Presets
    quickPresetsTitle: 'أمثلة وروابط سريعة:',
    presetWebsite: 'موقع ويب',
    presetWhatsApp: 'واتساب',
    presetMaps: 'خرائط جوجل',
    presetWifi: 'واي فاي',
    presetEmail: 'بريد إلكتروني',
    presetProfile: 'ملف شخصي',
    
    // Customization
    customizeTitle: '2. تخصيص المظهر والألوان',
    fgColorLabel: 'لون الرمز (النقاط)',
    bgColorLabel: 'لون الخلفية',
    palettePresetsTitle: 'نماذج ألوان جاهزة:',
    contrastCheckTitle: 'فحص التباين وسهولة القراءة:',
    contrastRatio: 'نسبة التباين',
    contrastExcellent: 'ممتاز: سهل القراءة للغاية على جميع كاميرات الهواتف',
    contrastGood: 'جيد: مقروء بوضوح وفق معايير WCAG',
    contrastWarning: 'تحذير: التباين منخفض، قد تواجه بعض الكاميرات صعوبة',
    contrastPoor: 'ضعيف جداً: قد لا يتمكن الهاتف من مسح الكود، نوصي بتعديله',
    autoFixContrastBtn: 'إصلاح التباين تلقائياً',
    
    // Logo & Styling
    logoSectionTitle: 'إضافة شعار في المنتصف (اختياري)',
    noLogo: 'بدون شعار',
    uploadLogo: 'رفع شعار مخصص',
    uploadHint: 'يدعم PNG أو SVG أو JPG بخلفية شفافة',
    removeLogo: 'إزالة الشعار',
    logoSize: 'حجم الشعار',
    presetLogos: 'أيقونات سريعة:',
    
    // Style options
    styleTitle: 'نمط النقاط والإطار:',
    styleSquares: 'مربعات كلاسيكية',
    styleRounded: 'زوايا ناعمة',
    styleDots: 'نقاط دائرية',
    marginLabel: 'الهامش المحيط (Quiet Zone):',
    errorCorrectionLabel: 'مستوى تصحيح الأخطاء (Error Correction):',
    errorCorrectionHint: 'يتم الرفع تلقائياً إلى المستوى العالي (High 30%) عند وضع شعار لضمان دقة القراءة 100%.',
    
    // Preview & Export
    previewTitle: 'معاينة الرمز وتصديره',
    previewBadgeInstant: 'توليد فوري < 50ms',
    downloadPng: 'تحميل كصورة PNG',
    downloadSvg: 'تحميل كملف فكتور SVG',
    copyImage: 'نسخ الرمز كصورة',
    copyImageSuccess: 'تم نسخ الصورة إلى الحافظة بنجاح!',
    copyUrl: 'نسخ الرابط',
    copyUrlSuccess: 'تم نسخ الرابط!',
    shareQr: 'مشاركة',
    shareError: 'المشاركة غير مدعومة في هذا المتصفح',
    resolutionLabel: 'دقة التحميل (PNG):',
    resStandard: 'شاشات (512px)',
    resHD: 'عالي الدقة (1024px)',
    resPrint: 'طباعة ولافتات (2048px)',
    scanTesterBtn: 'محاكي المسح والتحقق',
    
    // History
    historyTitle: 'سجل الروابط والرموز المحلية',
    historySubtitle: 'تُحفظ الرموز التي أنشأتها محلياً على جهازك لتسهيل الرجوع إليها بدون الحاجة لإعادة توليدها.',
    clearHistoryBtn: 'مسح السجل بالكامل',
    noHistory: 'لا توجد رموز محفوظة حالياً. الرموز التي تنشئها ستظهر هنا تلقائياً.',
    loadToEditor: 'فتح للتعديل',
    deleteItem: 'حذف',
    searchHistoryPlaceholder: 'بحث في السجل...',
    
    // Features showcase
    featInstantTitle: 'توليد فوري فائق السرعة',
    featInstantDesc: 'معالجة محلية داخل المتصفح بأقل من 50 جزءاً من الثانية دون انتظار تحميل من خوادم خارجية.',
    featPrivacyTitle: 'خصوصية وأمان 100%',
    featPrivacyDesc: 'جميع الروابط تُعالج محلياً في جهازك ولا يتم حفظ أو إرسال أي رابط لأي خادم خارجي.',
    featPrintTitle: 'جاهز للطباعة بدقة فائقة',
    featPrintDesc: 'تصدير بصيغتي SVG متجهة غير محدودة الأبعاد أو PNG بدقة تصل إلى 2048 بكسل.',
    featCustomTitle: 'تخصيص ذكي مع فحص التباين',
    featCustomDesc: 'تحكم كامل بالألوان وإضافة الشعارات مع فاحص تباين ذكي يحميك من إنتاج أكواد غير مقروءة.',
    
    // Scanner Modal
    scannerModalTitle: 'محاكي التحقق من قراءة الرمز',
    scannerModalDesc: 'شاهد كيف يبدو الرمز من خلال كاميرا الهاتف مع فحص فك التشفير والتأكد من فتح الرابط المطلوب.',
    testLinkBtn: 'تجربة فتح الرابط في نافذة جديدة',
    scannedContent: 'المحتوى المقروء من الكود:',
    closeModal: 'إغلاق',
    
    // Footer
    footerRights: 'جميع الحقوق محفوظة © 2026. أداة مجانية مفتوحة ومتاحة للجميع.',
    footerTagline: 'صُمم لتوفير أعلى معايير السرعة والخصوصية والدقة في توليد رموز QR.',
    footerCreator: 'تنفيذ وفكرة: ياسر مصطفى وفيق',
  },
  en: {
    appTitle: 'Instant Free QR Code Generator',
    appSubtitle: 'Fast, lightweight, and 100% free tool to convert any URL into a high-quality QR Code for instant download, printing, and sharing.',
    navGenerator: 'Generator',
    navFeatures: 'Features',
    navHistory: 'History',
    navFaq: 'FAQ',
    themeToggle: 'Toggle Theme',
    langToggle: 'العربية',
    
    // URL input
    urlInputTitle: '1. Enter Destination URL',
    urlInputPlaceholder: 'https://example.com or enter your site, store, or page link...',
    pasteButton: 'Paste',
    clearButton: 'Clear',
    validUrl: 'Valid URL ready to generate',
    invalidUrl: 'Please enter a valid URL (e.g. https://example.com)',
    autoFixedProtocol: 'Auto-added https:// prefix for direct opening when scanned',
    
    // Presets
    quickPresetsTitle: 'Quick Presets:',
    presetWebsite: 'Website',
    presetWhatsApp: 'WhatsApp',
    presetMaps: 'Google Maps',
    presetWifi: 'Wi-Fi',
    presetEmail: 'Email',
    presetProfile: 'Social Profile',
    
    // Customization
    customizeTitle: '2. Customize Colors & Style',
    fgColorLabel: 'Dots / Foreground',
    bgColorLabel: 'Background Color',
    palettePresetsTitle: 'Curated Palettes:',
    contrastCheckTitle: 'Contrast & Camera Readability:',
    contrastRatio: 'Contrast Ratio',
    contrastExcellent: 'Excellent: Effortless scanning on all smartphone cameras',
    contrastGood: 'Good: High legibility adhering to WCAG standards',
    contrastWarning: 'Warning: Low contrast, older lenses might struggle',
    contrastPoor: 'Very Poor: Phones may fail to scan, please adjust colors',
    autoFixContrastBtn: 'Auto-Fix Contrast',
    
    // Logo & Styling
    logoSectionTitle: 'Center Logo / Icon (Optional)',
    noLogo: 'No Logo',
    uploadLogo: 'Upload Custom Logo',
    uploadHint: 'Supports PNG, SVG, or JPG with transparent background',
    removeLogo: 'Remove Logo',
    logoSize: 'Logo Size',
    presetLogos: 'Quick Icons:',
    
    // Style options
    styleTitle: 'Module Shape & Padding:',
    styleSquares: 'Classic Squares',
    styleRounded: 'Smooth Rounded',
    styleDots: 'Circular Dots',
    marginLabel: 'Quiet Zone (Margin):',
    errorCorrectionLabel: 'Error Correction Level:',
    errorCorrectionHint: 'Automatically boosted to High (30%) when a center logo is applied to guarantee 100% scan integrity.',
    
    // Preview & Export
    previewTitle: 'Live Preview & Export',
    previewBadgeInstant: 'Client-side < 50ms',
    downloadPng: 'Download PNG Image',
    downloadSvg: 'Download Vector SVG',
    copyImage: 'Copy QR to Clipboard',
    copyImageSuccess: 'QR image copied to clipboard!',
    copyUrl: 'Copy URL',
    copyUrlSuccess: 'URL copied!',
    shareQr: 'Share',
    shareError: 'Web Share is not supported in this browser',
    resolutionLabel: 'PNG Export Resolution:',
    resStandard: 'Screen (512px)',
    resHD: 'High-Res HD (1024px)',
    resPrint: 'Print & Signage (2048px)',
    scanTesterBtn: 'Scanner Simulator',
    
    // History
    historyTitle: 'Local History & Saved Codes',
    historySubtitle: 'Codes you create are automatically stored locally on your device for quick access without re-generation.',
    clearHistoryBtn: 'Clear All History',
    noHistory: 'No saved QR codes yet. Generated codes will appear here automatically.',
    loadToEditor: 'Load to Editor',
    deleteItem: 'Delete',
    searchHistoryPlaceholder: 'Search history...',
    
    // Features showcase
    featInstantTitle: 'Instant & Ultra Fast',
    featInstantDesc: '100% client-side JavaScript execution in under 50ms without round trips to external servers.',
    featPrivacyTitle: 'Private & Secure',
    featPrivacyDesc: 'All URLs remain on your device. Zero data sent to analytics or third-party servers.',
    featPrintTitle: 'Print-Ready Vector & High-Res',
    featPrintDesc: 'Download crisp vector SVG for billboards and business cards, or PNG up to 2048px.',
    featCustomTitle: 'Intelligent Contrast Checking',
    featCustomDesc: 'Real-time WCAG contrast evaluation protects you from creating unscannable QR codes.',
    
    // Scanner Modal
    scannerModalTitle: 'Scan Verification & Phone Simulation',
    scannerModalDesc: 'Inspect how your QR code looks inside a camera viewfinder with decoded URL testing.',
    testLinkBtn: 'Test Open URL in New Tab',
    scannedContent: 'Decoded Content:',
    closeModal: 'Close',
    
    // Footer
    footerRights: 'All rights reserved © 2026. 100% Free & Open Tool.',
    footerTagline: 'Engineered for speed, privacy, and flawless QR code readability.',
    footerCreator: 'Concept & Implementation by Yasser Mostafa Wafiq',
  },
};
