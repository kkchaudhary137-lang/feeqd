import React from 'react';
import { MessageCircle, Link, Globe, TrendingUp, Filter, UserCheck, DollarSign } from 'lucide-react';
import { Reveal } from './Reveal';

export const BenefitsSection: React.FC = () => {
  return (
    <section id="benefits" className="w-full py-24 px-4 flex flex-col items-center">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block bg-brand-orange border-2 border-black shadow-neo-sm px-4 py-1 mb-8 transform -rotate-1 hover:rotate-0 transition-transform">
            <span className="font-display font-black text-xs uppercase tracking-widest">Benefits</span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-6xl leading-tight mb-6">
            FINALLY, A CLEAR PATH<br />
            <span className="inline-block relative">
              FROM FEEDBACK TO FEATURES
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="font-sans text-gray-500 text-lg md:text-xl leading-relaxed">
            Collect feedback from everywhere, see what really matters, and build features your users will actually pay for.
          </p>
        </div>
      </Reveal>

      {/* Bento Grid */}
      <div className="max-w-[1100px] w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Collect Anywhere */}
        <div className="md:col-span-2">
          <Reveal delay={100}>
            <div className="h-full bg-[#FAFA9D] border-2 border-black p-8 shadow-neo flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden group hover:shadow-neo-hover transition-all duration-200 min-h-[300px]">
              <div className="flex-1 z-10">
                <h3 className="font-display font-black text-3xl mb-4 uppercase">COLLECT ANYWHERE</h3>
                <p className="font-sans font-medium text-black/80 leading-relaxed text-lg">
                  Widget on your site, shared links, or import from tools. Catch feedback wherever it happens.
                </p>
              </div>
              <div className="bg-white border-2 border-black rounded-xl p-4 w-60 shadow-sm transform rotate-3 group-hover:rotate-0 transition-transform duration-300 shrink-0 z-0 relative">
                 <div className="absolute -top-3 -right-3 bg-blue-500 border-2 border-black text-white p-1 rounded-full z-20">
                    <Globe className="w-4 h-4" />
                 </div>
                 <div className="flex gap-2 mb-4 justify-center border-b border-gray-100 pb-3">
                    <div className="w-8 h-8 rounded bg-purple-100 border border-purple-200 flex items-center justify-center"><MessageCircle className="w-4 h-4 text-purple-600" /></div>
                    <div className="w-8 h-8 rounded bg-orange-100 border border-orange-200 flex items-center justify-center"><span className="font-bold text-orange-600 text-xs">Zap</span></div>
                    <div className="w-8 h-8 rounded bg-green-100 border border-green-200 flex items-center justify-center"><span className="font-bold text-green-600 text-xs">CSV</span></div>
                 </div>
                 <div className="space-y-2">
                    <div className="bg-gray-50 p-2 rounded border border-gray-100 text-xs font-mono text-gray-500">
                       New feedback from <span className="text-black font-bold">Slack</span>
                    </div>
                    <div className="bg-gray-50 p-2 rounded border border-gray-100 text-xs font-mono text-gray-500">
                       Imported 34 rows from <span className="text-black font-bold">Intercom</span>
                    </div>
                 </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Card 2: No Setup */}
        <div className="md:col-span-1">
          <Reveal delay={200}>
            <div className="h-full bg-white border-2 border-black p-8 shadow-neo hover:shadow-neo-hover transition-all duration-200 flex flex-col relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-10">
                <Link className="w-24 h-24" />
              </div>
              <h3 className="font-display font-black text-2xl mb-3 uppercase z-10">NO SETUP REQUIRED</h3>
              <p className="font-sans text-gray-600 leading-relaxed z-10 mb-6">
                Share a link, get feedback. Perfect for quick surveys or when you can't add code to your site.
              </p>
              <div className="mt-auto bg-gray-100 rounded-full border border-gray-300 p-1 flex items-center gap-2">
                <div className="bg-white border border-gray-300 rounded-full px-3 py-1 text-xs font-mono text-gray-500 truncate flex-1">
                  feeqd.io/v/your-project
                </div>
                <div className="bg-black text-white rounded-full p-1.5">
                   <Link className="w-3 h-3" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Card 3: See Big Picture */}
        <div className="md:col-span-1">
          <Reveal delay={200}>
            <div className="h-full bg-[#D6F5F2] border-2 border-black p-8 shadow-neo hover:shadow-neo-hover transition-all duration-200 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-black text-2xl mb-3 uppercase">SEE THE BIG PICTURE</h3>
                <p className="font-sans text-black/80 font-medium leading-relaxed mb-6">
                  All feedback in one place. Spot patterns, trends, and what your users really care about.
                </p>
              </div>
              
              <div className="bg-white border-2 border-black rounded-lg p-3">
                 <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase">Trending</span>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                 </div>
                 <div className="space-y-2">
                    <div className="flex items-center gap-2">
                       <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-black w-[80%]"></div>
                       </div>
                       <span className="text-[10px] font-bold">Dark Mode</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-black w-[45%]"></div>
                       </div>
                       <span className="text-[10px] font-bold">API</span>
                    </div>
                 </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Card 4: Know Your Users */}
        <div className="md:col-span-2">
          <Reveal delay={300}>
            <div className="h-full bg-[#FFD8A8] border-2 border-black p-8 shadow-neo flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden group hover:shadow-neo-hover transition-all duration-200 min-h-[300px]">
              <div className="flex-1 z-10">
                <h3 className="font-display font-black text-3xl mb-4 uppercase">KNOW YOUR USERS</h3>
                <p className="font-sans font-medium text-black/80 leading-relaxed text-lg">
                  Filter by paying customers, free users, or custom tags. Build for the users that matter most.
                </p>
              </div>
              <div className="bg-white border-2 border-black rounded-xl p-4 w-64 shadow-sm transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 shrink-0 z-0">
                 <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                    <span className="font-display font-bold text-sm">Feedback Source</span>
                    <Filter className="w-4 h-4 text-gray-400" />
                 </div>
                 <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded border border-green-100">
                      <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center border border-green-300">
                         <DollarSign className="w-4 h-4 text-green-800" />
                      </div>
                      <div className="flex-1">
                         <div className="text-xs font-bold text-green-900">Paying Customers</div>
                         <div className="text-[10px] text-green-700">High Priority</div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-2 opacity-50 grayscale">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300">
                         <UserCheck className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1">
                         <div className="text-xs font-bold text-gray-900">Free Users</div>
                         <div className="text-[10px] text-gray-500">Normal Priority</div>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};