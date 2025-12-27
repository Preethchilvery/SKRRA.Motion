import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FloatingCard: React.FC = () => {
  return (
    <div className="
      backdrop-blur-xl 
      bg-white/40 
      border border-white/40 
      p-2 pr-2 
      rounded-2xl 
      flex items-center gap-5 
      shadow-2xl shadow-purple-900/20
      max-w-md w-[90%] md:w-auto 
      mx-auto
      hover:bg-white/50 transition-all duration-300
    ">
      <img
        alt="Yoga Pose Thumbnail"
        className="w-20 h-20 rounded-xl object-cover shadow-md shrink-0"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeq5NEUISGJPwkMBjvS26gVsR1WMYY8v5Ye7Chb8-uPBz8YV0WRzEYxGWjzVimxpTfWkSMa0xLy_V7FZTHGoDNSpBdJQQuuJhJskDzoMWZUYE9fpXn9scRrE2tcDHbDsjhG27houDywDCMqlmeGEM6u5Ssy3RoTrBI1nhnWCxu4A-Tq78iAkah0maiWLmmVIJI49w70Qvwcps2taOZnhN6PdLZS13Lm-DC0XyMTcwhRWC461Bt4v5lMoO3TPtP__BJneBlxW8nnyY"
      />

      <div className="flex-1 text-left min-w-[180px]">
        <span className="block text-[10px] uppercase tracking-wider text-gray-900 mb-1 font-bold">Class of the month</span>
        <h3 className="font-display font-bold text-xl leading-tight text-gray-900 drop-shadow-sm">Best breathing techniques</h3>
      </div>

      <button className="w-10 h-10 flex items-center justify-center bg-white rounded-xl text-gray-900 shadow-lg hover:scale-110 hover:shadow-xl transition-all shrink-0 self-start mt-2 mr-2 group">
        <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
      </button>
    </div>
  );
};

export default FloatingCard;