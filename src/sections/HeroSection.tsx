import React from 'react';
import { useLanguage } from '../app/providers/LanguageContext';
import { PROJECT_INFO } from '../data/project';
import { ExternalLink, ArrowDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { isArabic } = useLanguage();

  return (
    <section id="overview" className="pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
        
        {/* Subtle Status Line */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-xs text-[#D4C198]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>
            {isArabic
              ? `منصة مجانية • ${PROJECT_INFO.status.ar} • تدشين ${PROJECT_INFO.launchDate.ar}`
              : `Free Platform • ${PROJECT_INFO.status.en} • Launched ${PROJECT_INFO.launchDate.en}`}
          </span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.2]">
            {isArabic ? PROJECT_INFO.tagline.ar : PROJECT_INFO.tagline.en}
          </h1>
          <p className="text-base sm:text-xl text-[#9CA8A2] leading-relaxed font-normal">
            {isArabic
              ? 'منصة تعليمية بالذكاء الاصطناعي تساعد رواد النشاط والمشرفين في المدارس على إعداد التقارير، الإذاعات الصباحية، وخطط النشاط خلال 5 ثوانٍ.'
              : 'An AI-powered educational platform helping school activity leaders prepare formal reports, morning broadcasts, and activity plans in 5 seconds.'}
          </p>
        </div>

        {/* Clean Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={PROJECT_INFO.urls.platform}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B39A63] hover:bg-[#C2A870] text-[#111714] font-semibold text-sm sm:text-base transition-colors"
          >
            <span>{isArabic ? 'زيارة منصة نشاط' : 'Visit Nashat Platform'}</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href="#preview"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-gray-200 font-medium text-sm sm:text-base transition-colors"
          >
            <span>{isArabic ? 'استعراض الشاشات' : 'Preview Screens'}</span>
            <ArrowDown className="w-4 h-4 text-[#B39A63]" />
          </a>
        </div>

        {/* Clean Product Hero Frame */}
        <div className="pt-8">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0D120F] shadow-2xl">
            <img
              src="/assets/nashat-home-new.jpg"
              alt={isArabic ? 'الواجهة الرئيسية لمنصة نشاط' : 'Nashat Platform Home'}
              className="w-full h-auto object-cover"
              loading="eager"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
