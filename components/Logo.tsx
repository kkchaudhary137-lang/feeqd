import React from 'react';
import { MessageSquare } from 'lucide-react';

export const Logo: React.FC = () => {
  return (
    <a href="#" className="flex items-center gap-2 group">
      <div className="relative">
        <div className="absolute -inset-1 bg-black rounded-lg translate-x-1 translate-y-1 transition-transform group-hover:translate-x-0 group-hover:translate-y-0"></div>
        <div className="relative bg-brand-yellow border-2 border-black rounded-lg p-1">
          <MessageSquare className="w-6 h-6 text-black fill-white stroke-[2.5px]" />
        </div>
      </div>
      <span className="font-display font-black text-2xl tracking-tight text-black">
        feeqd
      </span>
    </a>
  );
};