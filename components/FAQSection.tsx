import React, { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

export const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: "CAN I CANCEL ANYTIME?",
      answer: "Yes, absolutely! You can cancel your subscription at any time from your account settings. You will retain access until the end of your current billing period."
    },
    {
      question: "DO I NEED TO INSTALL CODE?",
      answer: "Not necessarily. While we have a widget you can embed, you can also use our standalone public boards or import feedback directly via CSV or integrations."
    },
    {
      question: "IS THERE A FREE TRIAL AVAILABLE?",
      answer: "Yes, we offer a 14-day free trial on all paid plans so you can explore the features, set up your roadmap, and start collecting feedback before committing."
    },
    {
      question: "CAN I KEEP MY ROADMAP PRIVATE?",
      answer: "Yes! On the Growth and Scale plans, you can have private internal roadmaps for your team while exposing a simplified public version to your users."
    },
    {
      question: "DOES IT INTEGRATE WITH SLACK?",
      answer: "Yes, feeqd integrates with Slack, Discord, and Linear. You can push new feedback to Slack channels and create Linear issues directly from feedback."
    },
    {
      question: "IS MY DATA SECURE?",
      answer: "We take security seriously. All data is encrypted at rest and in transit. We use industry-standard security practices to ensure your user data remains safe."
    }
  ];

  return (
    <section id="faq" className="w-full py-24 px-4 flex flex-col items-center">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block bg-[#FAFA9D] border-2 border-black shadow-neo-sm px-4 py-1 mb-8 transform rotate-2">
            <span className="font-display font-black text-xs uppercase tracking-widest">FAQ</span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-6xl leading-tight mb-6">
            COMMON QUESTIONS<br />
            <span className="underline decoration-wavy decoration-brand-orange underline-offset-4">ANSWERED CLEARLY</span>
          </h2>
          <p className="font-sans text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl">
            Here are clear answers to the most common questions we get from product managers and founders using feeqd.
          </p>
        </div>
      </Reveal>

      {/* FAQ List */}
      <div className="w-full max-w-3xl space-y-4">
        {faqs.map((faq, index) => (
          <Reveal key={index} delay={index * 100}>
            <FAQItem question={faq.question} answer={faq.answer} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-white border-2 border-black p-4 md:p-6 shadow-neo flex items-center justify-between group transition-all duration-200 ${isOpen ? 'translate-x-[2px] translate-y-[2px] shadow-none' : 'hover:-translate-y-1 hover:shadow-neo-hover'}`}
      >
        <span className="font-display font-black text-lg md:text-xl text-left uppercase">{question}</span>
        <div className={`w-10 h-10 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-brand-orange' : 'bg-brand-yellow group-hover:bg-brand-orange'}`}>
          {isOpen ? <ChevronDown className="w-6 h-6 text-black stroke-[3px]" /> : <ChevronRight className="w-6 h-6 text-black stroke-[3px]" />}
        </div>
      </button>
      
      {isOpen && (
        <div className="bg-white border-2 border-t-0 border-black p-6 animate-in slide-in-from-top-2 fade-in duration-200">
          <p className="font-sans text-gray-600 text-lg leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
};