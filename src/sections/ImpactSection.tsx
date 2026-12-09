import React from 'react';
import { useLanguage } from '../app/providers/LanguageContext';
import { AUTHORITATIVE_METRICS, VERCEL_ANALYTICS_DATA } from '../data/metrics';
import { MapPin } from 'lucide-react';

export const ImpactSection: React.FC = () => {
  const { isArabic } = useLanguage();

  const primary = AUTHORITATIVE_METRICS.filter(m => ['users', 'reports', 'broadcasts', 'plans'].includes(m.id));
  const secondary = AUTHORITATIVE_METRICS.filter(m => ['speed', 'retention', 'costs', 'revenue'].includes(m.id));

  return (
    <section id="impact" className="py-16 sm:py-24 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        
        {/* Heading */}
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            {isArabic ? 'الأرقام والأثر الميداني' : 'Impact & Real Numbers'}
          </h2>
          <p className="text-sm sm:text-base text-[#9CA8A2]">
            {isArabic
              ? 'إحصائيات معلنة من واقع تشغيل المنصة في المدارس السعودية.'
              : 'Project-reported metrics from live school operations across Saudi Arabia.'}
          </p>
        </div>

        {/* Primary Metrics Grid with Crisp Borders */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {primary.map(m => (
            <div
              key={m.id}
              className="p-4 sm:p-6 rounded-xl bg-[#141D18] border border-[#B39A63]/25 flex flex-col justify-between space-y-2"
            >
              <div className="space-y-1">
                <div className="font-mono text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#D4C198]">
                  {isArabic ? m.labelAr : m.labelEn}
                </div>
              </div>
              <p className="text-[11px] sm:text-xs text-[#9CA8A2] leading-relaxed pt-2 border-t border-white/5">
                {isArabic ? m.contextAr : m.contextEn}
              </p>
            </div>
          ))}
        </div>

        {/* Secondary Operational & Financial Metrics with Borders */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {secondary.map(m => (
            <div
              key={m.id}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1"
            >
              <div className="text-[11px] sm:text-xs text-[#9CA8A2]">
                {isArabic ? m.labelAr : m.labelEn}
              </div>
              <div className="font-mono text-lg sm:text-2xl font-bold text-white">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Nationwide Reach + Vercel Analytics Proof */}
        <div className="rounded-xl bg-[#141D18] border border-white/10 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D4C198]">
              <MapPin className="w-4 h-4 text-[#B39A63]" />
              <span>{isArabic ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-white">
              {isArabic ? 'انتشار في جميع مناطق المملكة' : 'Nationwide Reach'}
            </h3>
            <p className="text-xs sm:text-sm text-[#9CA8A2] leading-relaxed">
              {isArabic
                ? 'تصل المنصة إلى مستخدمين في كافة مناطق المملكة العربية السعودية الـ 13، وتوثق لوحة تحليلات Vercel أكثر من 3,009 زائر و11,191 مشاهدة خلال 30 يوماً.'
                : 'Nashat serves educators across all 13 regions of Saudi Arabia. Vercel Analytics documents 3,009 visitors and 11,191 page views over 30 days.'}
            </p>
            <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] sm:text-xs font-mono text-gray-300">
              <div className="p-2 rounded-lg bg-[#111714] border border-white/5 text-center">
                <div className="text-gray-400">{isArabic ? 'المساعد الذكي' : 'Generator'}</div>
                <div className="text-white font-bold">{VERCEL_ANALYTICS_DATA.topRoutes[0].visitors}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#111714] border border-white/5 text-center">
                <div className="text-gray-400">{isArabic ? 'الرئيسية' : 'Home Page'}</div>
                <div className="text-white font-bold">{VERCEL_ANALYTICS_DATA.topRoutes[1].visitors}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#111714] border border-white/5 text-center">
                <div className="text-gray-400">{isArabic ? 'التقارير' : 'Reports'}</div>
                <div className="text-white font-bold">{VERCEL_ANALYTICS_DATA.topRoutes[2].visitors}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0D120F]">
              <img
                src="/assets/nashat-analytics-new.jpg"
                alt="Vercel Analytics - Nashat"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
