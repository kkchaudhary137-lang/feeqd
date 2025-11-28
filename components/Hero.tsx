import React from 'react';
import { Button } from './Button';
import { ArrowRight, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Reveal } from './Reveal';

export const Hero: React.FC = () => {
  
  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FCD34D', '#FFD8A8', '#D6F5F2', '#000000']
    });
  };

  return (
    <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
      <Reveal>
        <div className="flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center justify-center bg-[#D6F5F2] border-2 border-black shadow-neo-sm px-4 py-1.5 transform -rotate-2 mb-8 hover:rotate-0 transition-transform duration-300 cursor-default">
            <span className="font-display font-bold uppercase tracking-wider text-sm flex items-center gap-2">
              <Star className="w-4 h-4 fill-black" />
              Join 2,000+ Product Makers
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-black text-5xl md:text-7xl leading-[0.95] md:leading-[0.9] tracking-tighter mb-8 text-black max-w-4xl">
            YOUR USERS ALREADY KNOW <span className="relative inline-block px-2">WHAT TO BUILD.<div className="absolute inset-0 bg-brand-yellow/30 -skew-y-1 -z-10 rounded-sm"></div></span>
            <br />
            <span className="text-gray-400">WE JUST ORGANIZE IT</span>
          </h1>

          {/* Subtext */}
          <p className="font-sans text-gray-600 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-medium">
            You're drowning in feedback—emails, support tickets, random Slack messages. What's actually worth building? <span className="font-bold text-black bg-brand-orange/20 px-1">feeqd</span> centralizes everything and shows you which features will actually move your business.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-12">
            <a href="#waitlist">
              <Button onClick={handleConfetti} variant="primary" size="lg" className="text-lg px-10">
                Join the waitlist
              </Button>
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-2 text-gray-500 font-medium text-sm md:text-base">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200" style={{ backgroundImage: `url(https://i.pravatar.cc/150?img=${i + 10})`, backgroundSize: 'cover' }}></div>
              ))}
            </div>
            <span>Loved by product teams at startups</span>
          </div>
        </div>
      </Reveal>
    </div>
  );
};