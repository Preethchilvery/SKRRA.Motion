import React from 'react';
import { Check } from 'lucide-react';
import FloatingCard from './FloatingCard';

const Hero: React.FC = () => {
  return (
    <main className="flex-grow flex flex-col items-center justify-start text-center px-4 pt-28 md:pt-32 pb-20 relative w-full">

      {/* Main Headline - Extra slow animation */}
      <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-[1.1] mb-5 max-w-3xl mx-auto tracking-tight animate-fade-in-up-slow opacity-0" style={{ animationDelay: '0.1s' }}>
        Find Your Inner <br className="hidden md:block" />
        Peace <span className="text-accent italic font-light font-display">Through</span> Yoga
      </h1>

      {/* Subtext */}
      <p className="text-lg md:text-xl text-gray-800 max-w-md mx-auto mb-8 leading-relaxed font-normal animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
        Join our online classes for a journey of balance and mindfulness. Transform your body and mind from the comfort of your home.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mb-10 w-full sm:w-auto px-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
        <button className="bg-primary text-white px-8 py-3 rounded-full font-medium text-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 min-w-[140px]">
          Get Started
        </button>
        <button className="bg-[#dccdb6]/40 text-gray-900 backdrop-blur-sm border border-gray-900/5 px-8 py-3 rounded-full font-medium text-lg hover:bg-[#dccdb6]/60 transition-all duration-300 min-w-[140px]">
          Explore Classes
        </button>
      </div>

      {/* Features List */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-base font-medium text-gray-800 animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s' }}>
        <div className="flex items-center gap-2">
          <div className="bg-gray-900/10 p-1 rounded-full"><Check className="w-2.5 h-2.5 text-gray-900" /></div>
          Guided Classes
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-gray-900/10 p-1 rounded-full"><Check className="w-2.5 h-2.5 text-gray-900" /></div>
          Unlimited Access
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-gray-900/10 p-1 rounded-full"><Check className="w-2.5 h-2.5 text-gray-900" /></div>
          Experienced Coaches
        </div>
      </div>

      {/* Floating Card - Positioned absolutely at bottom on large screens */}
      <div className="mt-16 md:mt-0 md:absolute md:bottom-12 lg:bottom-16 left-0 w-full flex justify-center animate-fade-in-up opacity-0" style={{ animationDelay: '1.0s' }}>
        <FloatingCard />
      </div>
    </main>
  );
};

export default Hero;