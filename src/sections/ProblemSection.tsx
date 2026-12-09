import React from 'react';
import { useLanguage } from '../app/providers/LanguageContext';
import { CORE_CAPABILITIES } from '../data/project';
import { Check } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const { isArabic, t } = useLanguage();

  return (
    <section id="story" className="py-20 sm:py-28 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            {isArabic ? 'لماذا بُنيت منصة نشاط؟' : 'Why Nashat?'}
          </h2>
          <p className="text-sm sm:text-base text-[#9CA8A2] leading-relaxed">
            {t.problem.coreMessageText}
          </p>
        </div>

        {/* Clean 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Column 1: The 4 Real Problems */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[#B39A63] border-b border-white/10 pb-3">
              {isArabic ? 'التحديات الميدانية' : 'The Field Challenges'}
            </h3>

            <div className="space-y-6">
              {t.problem.cards.map(card => (
                <div key={card.id} className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#B39A63]">{card.num}</span>
                    <h4 className="text-base font-semibold text-white">{card.title}</h4>
                  </div>
                  <p className="text-sm text-[#9CA8A2] leading-relaxed ps-6">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: The 8 Core Capabilities */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-emerald-400 border-b border-white/10 pb-3">
              {isArabic ? 'قدرات المنصة الحالية' : 'Core Platform Capabilities'}
            </h3>

            <ul className="space-y-4">
              {CORE_CAPABILITIES.map(cap => (
                <li key={cap.id} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#B39A63] flex-shrink-0 mt-1" />
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-white">
                      {isArabic ? cap.titleAr : cap.titleEn}
                    </div>
                    <p className="text-xs sm:text-sm text-[#9CA8A2] leading-relaxed">
                      {isArabic ? cap.descAr : cap.descEn}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};
