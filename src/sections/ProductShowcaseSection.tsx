import React, { useState } from 'react';
import { useLanguage } from '../app/providers/LanguageContext';

interface ScreenItem {
  id: string;
  route: string;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  imageSrc: string;
}

const SCREENS: ScreenItem[] = [
  {
    id: 'generator',
    route: 'Generator',
    labelAr: 'المساعد الذكي',
    labelEn: 'Smart Generator',
    descAr: 'اكتب وصفاً مختصراً للفعالية أو الإذاعة، ويقوم الذكاء الاصطناعي بصياغتها كاملة خلال 5 ثوانٍ مع إمكانية التعديل والنسخ.',
    descEn: 'Describe an activity or broadcast briefly; AI drafts the full structured document in 5 seconds ready for editing and export.',
    imageSrc: '/assets/nashat-generator-new.jpg'
  },
  {
    id: 'reports',
    route: 'Reports',
    labelAr: 'مكتبة التقارير',
    labelEn: 'Reports Library',
    descAr: 'نماذج تقارير مصنفة حسب المجال (العلوم، المواطنة، الثقافة، الكشافة، الرياضة) مع إمكانية الإنشاء اليدوي أو التعديل.',
    descEn: 'Categorized school activity report templates across STEM, Citizenship, Culture, Scouting, and Sports.',
    imageSrc: '/assets/nashat-reports-new.jpg'
  },
  {
    id: 'broadcasts',
    route: 'Broadcasts',
    labelAr: 'مكتبة الإذاعات',
    labelEn: 'Broadcasts',
    descAr: 'أرشيف أسبوعي للإذاعات الصباحية المدرسية مع خيار قراءة الإذاعة كاملة أو النسخة المختصرة.',
    descEn: 'Weekly archive of morning school broadcasts with full script and concise summary reading modes.',
    imageSrc: '/assets/nashat-broadcasts.jpg'
  },
  {
    id: 'home',
    route: 'Home Page',
    labelAr: 'الرئيسية',
    labelEn: 'Home Page',
    descAr: 'بوابة دخول سريعة وبسيطة تتيح لرائد النشاط البدء فوراً دون خطوات معقدة.',
    descEn: 'A clean, distraction-free starting point allowing educators to begin immediately.',
    imageSrc: '/assets/nashat-home-new.jpg'
  },
  {
    id: 'analytics',
    route: 'Vercel Analytics',
    labelAr: 'إحصائيات المنصة',
    labelEn: 'Live Analytics',
    descAr: 'توثيق مباشر من لوحة Vercel يظهر 3,009 زائر و11,191 مشاهدة للصفحات خلال 30 يوماً.',
    descEn: 'Direct Vercel Analytics telemetry showing 3,009 visitors and 11,191 page views in 30 days.',
    imageSrc: '/assets/nashat-analytics-new.jpg'
  }
];

export const ProductShowcaseSection: React.FC = () => {
  const { isArabic } = useLanguage();
  const [activeId, setActiveId] = useState<string>('generator');

  const current = SCREENS.find(s => s.id === activeId) || SCREENS[0];

  return (
    <section id="preview" className="py-20 sm:py-28 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Clean Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            {isArabic ? 'استعراض المنصة من الداخل' : 'Inside Nashat'}
          </h2>
          <p className="text-sm sm:text-base text-[#9CA8A2]">
            {isArabic
              ? 'لقطات حقيقية من واجهة التطبيق الحية كما يستخدمها رواد النشاط يومياً.'
              : 'Real production screens used daily by school activity leaders.'}
          </p>
        </div>

        {/* Clean Segmented Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SCREENS.map(screen => {
            const isActive = screen.id === activeId;
            return (
              <button
                key={screen.id}
                onClick={() => setActiveId(screen.id)}
                type="button"
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#B39A63] text-[#111714] font-semibold'
                    : 'bg-white/[0.04] text-gray-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {isArabic ? screen.labelAr : screen.labelEn}
              </button>
            );
          })}
        </div>

        {/* Large, Crisp Screenshot Frame */}
        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0D120F] shadow-2xl">
            <img
              src={current.imageSrc}
              alt={isArabic ? current.labelAr : current.labelEn}
              className="w-full h-auto max-h-[580px] object-contain mx-auto"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-sm text-[#9CA8A2]">
            <p className="max-w-2xl">
              {isArabic ? current.descAr : current.descEn}
            </p>
            <code className="font-mono text-xs text-[#D4C198] flex-shrink-0">
              {current.route}
            </code>
          </div>
        </div>

      </div>
    </section>
  );
};
