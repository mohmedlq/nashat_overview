import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { LanguageProvider } from './providers/LanguageContext';
import { Navbar } from '../components/navigation/Navbar';
import { HeroSection } from '../sections/HeroSection';
import { ProductShowcaseSection } from '../sections/ProductShowcaseSection';
import { ProblemSection } from '../sections/ProblemSection';
import { ImpactSection } from '../sections/ImpactSection';
import { ArchitectureSection } from '../sections/ArchitectureSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { Footer } from '../components/layout/Footer';

export const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#111714] text-[#F3F4F6] flex flex-col selection:bg-[#B39A63]/30 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ProductShowcaseSection />
        <ProblemSection />
        <ImpactSection />
        <ArchitectureSection />
        <TestimonialsSection />
      </main>

      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
      <Analytics />
    </LanguageProvider>
  );
};

export default App;
