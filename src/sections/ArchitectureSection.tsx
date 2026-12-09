import React from 'react';
import { useLanguage } from '../app/providers/LanguageContext';
import { PROJECT_INFO } from '../data/project';
import { Globe, Server, Cpu, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  const { isArabic } = useLanguage();
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const layers = [
    {
      icon: <Globe className="w-5 h-5 text-[#B39A63]" />,
      titleAr: 'الواجهة الأمامية (Vercel)',
      titleEn: 'Frontend (Vercel)',
      descAr: 'واجهة الويب التفاعلية لإدخال الوصف، مراجعة المسودة، وتصدير ملف PDF.',
      descEn: 'Interactive web client for prompt entry, draft editing, and local PDF export.'
    },
    {
      icon: <Server className="w-5 h-5 text-[#B39A63]" />,
      titleAr: 'الخادم الخلفي (ASP.NET Core على Somee)',
      titleEn: 'Backend (ASP.NET Core on Somee)',
      descAr: 'يستقبل الطلبات، يضبط التوجيه التربوي، ويؤمّن الاتصال مع نموذج الذكاء.',
      descEn: 'Processes requests, structures educational prompts, and proxies AI calls securely.'
    },
    {
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      titleAr: 'محرك التوليد (Gemini AI API)',
      titleEn: 'AI Engine (Gemini AI API)',
      descAr: 'يصيغ التقرير أو الإذاعة المدرسية المتكاملة خلال 5 ثوانٍ.',
      descEn: 'Synthesizes structured school reports and broadcasts in 5 seconds.'
    }
  ];

  return (
    <section id="architecture" className="py-20 sm:py-28 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        
        {/* Heading */}
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            {isArabic ? 'كيف يعمل النظام تقنياً؟' : 'Technical Architecture'}
          </h2>
          <p className="text-sm sm:text-base text-[#9CA8A2]">
            {isArabic
              ? 'بنية خفيفة ومنفصلة بدون تعقيد أو تكاليف تشغيلية.'
              : 'A lean, decoupled architecture built for speed and zero operational overhead.'}
          </p>
        </div>

        {/* Simple 3-Layer Horizontal Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {layers.map((layer, idx) => (
            <div key={idx} className="relative flex flex-col justify-between p-6 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {layer.icon}
                  <span className="font-mono text-xs text-gray-500">0{idx + 1}</span>
                </div>
                <h3 className="text-base font-semibold text-white">
                  {isArabic ? layer.titleAr : layer.titleEn}
                </h3>
                <p className="text-sm text-[#9CA8A2] leading-relaxed">
                  {isArabic ? layer.descAr : layer.descEn}
                </p>
              </div>
              {idx < 2 && (
                <div className="hidden md:flex absolute top-1/2 -end-4 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#111714] border border-white/15 items-center justify-center text-[#B39A63]">
                  <Arrow className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stateless Privacy & Origin Note */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-white/10">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#B39A63] flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-white">
                {isArabic ? 'خصوصية تامة (Stateless)' : 'Stateless Privacy'}
              </h4>
              <p className="text-xs sm:text-sm text-[#9CA8A2] leading-relaxed">
                {isArabic
                  ? 'لا يحفظ النظام تقارير المدارس في أي قاعدة بيانات ولا يعتمد على LocalStorage؛ تتم المعالجة لحظياً ويُصدّر التقرير مباشرة لجهاز المستخدم.'
                  : 'No school reports are stored in any database or LocalStorage. Processing happens in-memory and exports directly to the user’s device.'}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-white">
              {isArabic ? 'خلفية المشروع والتطوير' : 'Origin & Current Stage'}
            </h4>
            <p className="text-xs sm:text-sm text-[#9CA8A2] leading-relaxed">
              {isArabic ? PROJECT_INFO.founder.contextAr : PROJECT_INFO.founder.contextEn}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
