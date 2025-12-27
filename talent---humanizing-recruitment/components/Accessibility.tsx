import React from 'react';

const Accessibility: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button 
        className="group flex items-center bg-warm-100/90 hover:bg-white text-warm-900 text-xs font-mono py-2 px-4 rounded-full shadow-sm backdrop-blur-sm transition-all duration-300 border border-warm-200"
        aria-label="Toggle Accessibility Mode"
      >
        <span className="font-bold mr-2 uppercase tracking-wider opacity-60 group-hover:opacity-100">Off</span>
        <span className="opacity-80 group-hover:opacity-100">Accessibility Mode</span>
      </button>
    </div>
  );
};

export default Accessibility;