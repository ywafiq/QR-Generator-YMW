import React from 'react';
import { Zap, ShieldCheck, Printer, CheckCircle, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface FeaturesShowcaseProps {
  lang: Language;
}

export const FeaturesShowcase: React.FC<FeaturesShowcaseProps> = ({ lang }) => {
  const t = translations[lang];

  const features = [
    {
      icon: Zap,
      title: t.featInstantTitle,
      desc: t.featInstantDesc,
    },
    {
      icon: ShieldCheck,
      title: t.featPrivacyTitle,
      desc: t.featPrivacyDesc,
    },
    {
      icon: Printer,
      title: t.featPrintTitle,
      desc: t.featPrintDesc,
    },
    {
      icon: CheckCircle,
      title: t.featCustomTitle,
      desc: t.featCustomDesc,
    },
  ];

  const faqs = lang === 'ar' ? [
    {
      q: 'هل الخدمة مجانية بالكامل؟ وهل يوجد حد أقصى للاستخدام؟',
      a: 'نعم، الخدمة مجانية 100% بدون أي رسوم، وبدون إعلانات، وبدون أي قيود على عدد الرموز التي يمكنك توليدها أو تحميلها.',
    },
    {
      q: 'ما الفرق بين تحميل صورة PNG وملف SVG؟',
      a: 'صيغة PNG ممتازة للمواقع وشبكات التواصل والعروض التقديمية. أما صيغة SVG فهي متجهة (Vector) غير محدودة الدقة، وهي الخيار المثالي لمصممي الجرافيك والمطابع للافتات الإعلانية وبطاقات العمل.',
    },
    {
      q: 'ما أهمية فحص التباين (Contrast Check)؟',
      a: 'كاميرات الهواتف تقرأ رمز QR بناءً على الفرق اللوني بين النقاط والخلفية. إذا كانت الألوان متقاربة (مثلاً أزرق فاتح على خلفية بيضاء)، قد تفشل الكاميرا في المسح. الفاحص المدمج ينبهك فوراً ويقترح تعديلاً تلقائياً.',
    },
    {
      q: 'لماذا يعمل الكود حتى بعد وضع شعار في المنتصف؟',
      a: 'تقنية QR Code تحتوي على خوارزمية لتصحيح الأخطاء (Reed-Solomon Error Correction). عند إضافة شعار، نقوم تلقائياً برفع مستوى التصحيح إلى 30% (High)، مما يسمح للكاميرا بقراءة الكود بدقة كاملة حتى مع حجب جزء من منتصفه.',
    },
  ] : [
    {
      q: 'Is this service completely free? Are there any limits?',
      a: 'Yes, 100% free with no hidden fees, no watermark, no ads, and no limits on how many QR codes you can create or download.',
    },
    {
      q: 'What is the difference between PNG and SVG downloads?',
      a: 'PNG is ideal for digital screens, websites, and presentations. SVG is a vector format with infinite scalability, making it the perfect choice for professional print, business cards, and large banners.',
    },
    {
      q: 'Why is the contrast ratio checker important?',
      a: 'Smartphone cameras rely on luminance differences to distinguish modules. If the contrast is too low, lenses will struggle or fail to scan. Our built-in WCAG evaluator ensures high readability before you print.',
    },
    {
      q: 'How does the QR code stay scannable with a center logo?',
      a: 'QR codes use Reed-Solomon error correction. When a center logo is added, we automatically elevate error correction to High (Level H - 30%), ensuring 100% scan reliability even with the center covered.',
    },
  ];

  return (
    <div className="space-y-16 pt-16">
      {/* 4 Feature Cards */}
      <section id="features" className="scroll-mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 pt-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 text-center mb-8">
            {lang === 'ar' ? 'الأسئلة الشائعة والمعلومات التقنية' : 'Frequently Asked Questions & Technical Tips'}
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between font-semibold text-xs sm:text-sm cursor-pointer select-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
