import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Reveal } from './Reveal';

export const CTASection: React.FC = () => {

  const handleJoinWaitlist = () => {
    // Trigger confetti from both sides
    confetti({
      particleCount: 150,
      spread: 60,
      origin: { x: 0.1, y: 0.8 },
      colors: ['#FCD34D', '#FFD8A8', '#D6F5F2']
    });
    confetti({
      particleCount: 150,
      spread: 60,
      origin: { x: 0.9, y: 0.8 },
      colors: ['#FCD34D', '#FFD8A8', '#D6F5F2']
    });
  };

  return (
    <section id="waitlist" className="w-full py-12 px-4 flex justify-center mb-12">
      <Reveal width="100%">
        <div className="w-full max-w-[1100px] mx-auto bg-[#FAFA9D] border-2 border-black p-8 md:p-16 shadow-neo flex flex-col items-center text-center relative overflow-hidden">
          
          {/* Badge */}
          <div className="inline-block bg-brand-orange border-2 border-black shadow-neo-sm px-4 py-1 mb-8 transform -rotate-1">
            <span className="font-display font-black text-xs uppercase tracking-widest">Waitlist</span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-4xl md:text-6xl leading-tight mb-6 uppercase">
            DON'T MISS OUT!
          </h2>

          {/* Description */}
          <p className="font-sans text-black/70 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-medium">
            Join our waitlist to be the first to know. Sign up to receive updates and exclusive news about feeqd directly to your inbox.
          </p>

          {/* Input Field */}
          <div className="w-full max-w-md flex flex-col gap-4">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-white border-2 border-black h-14 pl-12 pr-6 rounded-lg font-sans text-lg focus:outline-none focus:ring-0 placeholder:text-gray-400 shadow-sm"
              />
            </div>
            <button 
              onClick={handleJoinWaitlist}
              className="w-full bg-black text-white border-2 border-black h-14 rounded-lg font-display font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2 shadow-neo active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              Join Waitlist
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-500 font-sans">
              No spam, just important updates. Read our <a href="#" className="underline decoration-1 underline-offset-2 hover:text-black">Privacy Policy</a>.
          </p>

        </div>
      </Reveal>
    </section>
  );
};