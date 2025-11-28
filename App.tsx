import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturePreview } from './components/FeaturePreview';
import { ProblemSection } from './components/ProblemSection';
import { BenefitsSection } from './components/BenefitsSection';
import { HowItWorks } from './components/HowItWorks';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden font-sans">
      <Navbar />
      <main className="flex-grow flex flex-col items-center pt-16 md:pt-24 w-full">
        
        {/* Hero Section */}
        <div className="w-full px-4 flex flex-col items-center mb-32">
          <Hero />
          <div className="w-full max-w-[1400px] mt-16 md:mt-20 relative z-10">
            <FeaturePreview />
          </div>
        </div>

        {/* Main Content Sections */}
        <ProblemSection />
        <BenefitsSection />
        <HowItWorks />
        <PricingSection />
        <FAQSection />
        <CTASection />
        
      </main>
      
      <Footer />
    </div>
  );
}