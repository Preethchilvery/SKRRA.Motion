import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timeouts = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1200),
      setTimeout(() => setStage(3), 2000),
    ];
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <main className="min-h-screen w-full px-4 z-10 relative pointer-events-none lowercase">

      {/* Bottom Right Box */}
      <div className="absolute bottom-0 right-0 pointer-events-auto">
        <div
          className={`bg-white/95 backdrop-blur-2xl px-12 py-10 shadow-[-20px_-20px_50px_rgba(0,0,0,0.1)] transition-all duration-[2000ms] ease-out border-t border-l border-white/40 hover:bg-white cursor-pointer group flex items-end justify-between min-w-[400px] rounded-tl-[4rem] ${stage >= 2 ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-20 translate-y-20'
            }`}
        >
          <div className="flex flex-col">
            <span className="text-gray-400 text-sm font-bold uppercase tracking-[0.3em] mb-3">Find</span>
            <span className="text-gray-900 font-serif italic text-5xl md:text-6xl font-bold leading-none">Uncommon</span>
            <span className="text-gray-900 text-3xl md:text-4xl font-bold uppercase tracking-widest mt-2">Talent</span>
          </div>
          <ArrowRight
            className="text-gray-900 opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500 transform shrink-0 ml-12 mb-2"
            size={56}
          />
        </div>
      </div>

    </main>
  );
};

export default Hero;