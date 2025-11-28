import React from 'react';
import { Download, PieChart, Hammer } from 'lucide-react';
import { Reveal } from './Reveal';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="w-full py-24 px-4 flex flex-col items-center bg-[#FDFDFD]">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block bg-[#D6F5F2] border-2 border-black shadow-neo-sm px-4 py-1 mb-8">
            <span className="font-display font-black text-xs uppercase tracking-widest">How It Works</span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-6xl leading-tight mb-6">
            JUST 3 STEPS TO<br />
            <span className="decoration-brand-yellow decoration-4 underline underline-offset-4">GET STARTED</span>
          </h2>
          <p className="font-sans text-gray-500 text-lg md:text-xl leading-relaxed">
            From chaos to clarity in minutes. Here's how feeqd turns your feedback mess into actionable insights.
          </p>
        </div>
      </Reveal>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full">
        <Reveal delay={100}>
          <StepCard 
            number="01"
            title="CAPTURE EVERYTHING"
            description="Widget, links, imports - get feedback from anywhere your users are talking. No more lost requests in email threads."
            icon={<Download className="w-6 h-6" />}
          />
        </Reveal>
        <Reveal delay={200}>
          <StepCard 
            number="02"
            title="SEE WHAT MATTERS"
            description="Sort by user type, spot trends, and find the features that will actually move the needle for your business."
            icon={<PieChart className="w-6 h-6" />}
          />
        </Reveal>
        <Reveal delay={300}>
          <StepCard 
            number="03"
            title="BUILD WITH CONFIDENCE"
            description="No more shooting in the dark. Build the features your best customers are asking for, not what you think they want."
            icon={<Hammer className="w-6 h-6" />}
          />
        </Reveal>
      </div>
    </section>
  );
};

const StepCard: React.FC<{ number: string; title: string; description: string; icon: React.ReactNode }> = ({ number, title, description, icon }) => {
  return (
    <div className="bg-white border-2 border-black p-8 shadow-neo flex flex-col items-start h-full hover:-translate-y-1 hover:shadow-neo-hover transition-all duration-200">
      <div className="flex items-center justify-between w-full mb-6">
        <div className="font-display font-black text-5xl text-gray-200 opacity-50">{number}</div>
        <div className="w-12 h-12 bg-brand-yellow border-2 border-black rounded-full flex items-center justify-center">
            <div className="text-black stroke-[2.5px]">{icon}</div>
        </div>
      </div>
      <h3 className="font-display font-black text-2xl mb-4 uppercase">{title}</h3>
      <p className="font-sans text-gray-600 font-medium leading-relaxed">
        {description}
      </p>
    </div>
  );
};