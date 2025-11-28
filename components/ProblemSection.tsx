import React from 'react';
import { X } from 'lucide-react';
import { Reveal } from './Reveal';

export const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="w-full py-24 px-4 flex flex-col items-center">
      <Reveal>
        <div className="flex flex-col items-center text-center">
          {/* Section Badge */}
          <div className="inline-block bg-brand-orange border-2 border-black shadow-neo-sm px-4 py-1 mb-8">
            <span className="font-display font-black text-xs uppercase tracking-widest">The Problem</span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-4xl md:text-6xl text-center leading-tight mb-6 max-w-3xl">
            STOP GUESSING.<br />
            <span className="bg-gradient-to-r from-red-100 to-transparent pr-4">START LISTENING.</span>
          </h2>

          {/* Subtext */}
          <p className="font-sans text-gray-500 text-center max-w-2xl text-lg mb-16 leading-relaxed">
            Building a product is hard enough. It's nearly impossible when your user feedback is scattered across five different tools and you don't know who to listen to.
          </p>
        </div>
      </Reveal>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <Reveal delay={100}>
          <ProblemCard 
            title="SCATTERED EVERYWHERE" 
            description="Feedback lives in Intercom, Slack, Email, and random spreadsheets. You lose track of great ideas daily."
          />
        </Reveal>
        <Reveal delay={200}>
          <ProblemCard 
            title="THE LOUDEST VOICE" 
            description="You end up building features for the one angry user who emails you, ignoring the silent majority of paying customers."
          />
        </Reveal>
        <Reveal delay={300}>
          <ProblemCard 
            title="WASTED DEV CYCLES" 
            description="Shipping features nobody uses is expensive. Without data, you're just gambling with your engineering time."
          />
        </Reveal>
      </div>
    </section>
  );
};

const ProblemCard: React.FC<{ title: string; description: string }> = ({ title, description }) => {
  return (
    <div className="bg-white border-2 border-black p-8 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200 flex flex-col items-center text-center h-full">
      <div className="w-12 h-12 bg-[#FAFA9D] rounded-full border-2 border-black flex items-center justify-center mb-6 shadow-sm">
        <X className="w-6 h-6 text-black stroke-[3px]" />
      </div>
      <h3 className="font-display font-black text-2xl mb-4 uppercase leading-tight">{title}</h3>
      <p className="font-sans text-gray-600 leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
};