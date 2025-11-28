import React from 'react';
import { Button } from './Button';
import { Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

export const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="w-full py-24 px-4 flex flex-col items-center">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange border-2 border-black shadow-neo-sm px-4 py-1 mb-8">
            <span className="font-display font-black text-xs uppercase tracking-widest">Pricing</span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-6xl leading-tight mb-6">
            CHOOSE THE PLAN THAT<br />
            BEST FITS YOUR <span className="text-white bg-black px-2 transform skew-x-[-10deg] inline-block">GOALS</span>
          </h2>
          <p className="font-sans text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl">
            Start small or scale fast with flexible plans built for creators teachers and teams ready to grow without limits.
          </p>
        </div>
      </Reveal>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full items-start">
        
        {/* Starter Plan */}
        <Reveal delay={100}>
          <PricingCard 
            title="STARTER"
            description="Perfect for indie hackers and solo founders validating their product ideas."
            price="19.99€"
            bgColor="bg-[#FAFA9D]" // Yellow
            features={[
              "1 Project",
              "Unlimited Feedback",
              "Public Roadmap",
              "Up to 100 Voters",
              "Email Support"
            ]}
          />
        </Reveal>

        {/* Pro Plan */}
        <Reveal delay={200}>
          <PricingCard 
            title="GROWTH"
            description="For growing startups that need to prioritize features based on revenue impact."
            price="49.99€"
            bgColor="bg-[#FFD8A8]" // Orange
            features={[
              "3 Projects",
              "Unlimited Voters",
              "Revenue Analysis",
              "User Segmentation",
              "Intercom Integration"
            ]}
          />
        </Reveal>

        {/* Academy Plan */}
        <Reveal delay={300}>
          <PricingCard 
            title="SCALE"
            description="For established teams needing advanced privacy, SSO, and custom branding."
            price="99.99€"
            bgColor="bg-[#D6F5F2]" // Teal
            features={[
              "Unlimited Projects",
              "Private Boards",
              "SSO / SAML",
              "Custom Domain",
              "Priority Support"
            ]}
          />
        </Reveal>

      </div>
    </section>
  );
};

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  bgColor: string;
  features: string[];
}

const PricingCard: React.FC<PricingCardProps> = ({ title, description, price, bgColor, features }) => {
  return (
    <div className={`w-full ${bgColor} border-2 border-black p-8 shadow-neo flex flex-col h-full hover:shadow-neo-hover transition-all duration-200 hover:-translate-y-1`}>
      <h3 className="font-display font-black text-3xl mb-4 uppercase">{title}</h3>
      <p className="font-sans font-medium text-black/80 mb-8 min-h-[80px]">
        {description}
      </p>
      
      <div className="flex items-end gap-2 mb-8">
        <span className="font-display font-black text-5xl">{price}</span>
        <span className="font-sans font-bold text-lg mb-2">/ MO</span>
      </div>

      <div className="mb-8">
        <span className="font-display font-bold text-xs uppercase tracking-wider mb-4 block">INCLUDES:</span>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 font-sans font-medium">
              <Sparkles className="w-4 h-4 fill-black text-black" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
        <a href="#waitlist">
          <Button variant="primary" fullWidth className="bg-brand-yellow hover:bg-white">
            Join Waitlist
          </Button>
        </a>
      </div>
    </div>
  );
};