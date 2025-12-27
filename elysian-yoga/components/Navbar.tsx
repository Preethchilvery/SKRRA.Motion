import React, { useState } from 'react';
import { Sun, ArrowUpRight, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="w-full px-6 py-6 grid grid-cols-2 md:grid-cols-3 items-center relative z-50 animate-fade-in-down" style={{ animationDelay: '0s' }}>
      <div className="justify-self-start flex items-center gap-2">
        <Sun className="text-gray-900 w-8 h-8" />
        <span className="font-display font-bold text-2xl tracking-wide text-gray-900">Elysian</span>
      </div>

      {/* Desktop Nav - Centered */}
      <nav className="hidden md:flex justify-self-center items-center gap-10 text-gray-800">
        <a className="text-lg font-bold hover:text-accent transition-colors" href="#">Home</a>
        <a className="text-lg font-bold hover:text-accent transition-colors" href="#">Classes</a>
        <a className="text-lg font-bold hover:text-accent transition-colors" href="#">Plans</a>
        <a className="text-lg font-bold hover:text-accent transition-colors" href="#">Company</a>
      </nav>

      {/* Desktop Actions - Right Aligned */}
      <div className="hidden md:flex justify-self-end items-center gap-4">
        <a className="flex items-center gap-2 bg-white px-6 py-2.5 rounded-full text-lg font-bold text-gray-900 shadow-md hover:shadow-lg hover:bg-gray-50 transition-all" href="#">
          Login
          <ArrowUpRight className="w-5 h-5" />
        </a>
        <a className="bg-primary hover:bg-primary/90 text-white text-lg font-bold px-6 py-2.5 rounded-full transition-all shadow-glow hover:shadow-lg" href="#">
          Get Started
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden justify-self-end text-gray-900 p-2" onClick={toggleMenu}>
        {isMobileMenuOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md p-6 flex flex-col gap-4 border-b border-gray-100 shadow-xl md:hidden animate-fade-in z-50">
          <a className="text-base font-medium text-gray-800 py-2 border-b border-gray-50" href="#">Home</a>
          <a className="text-base font-medium text-gray-800 py-2 border-b border-gray-50" href="#">Classes</a>
          <a className="text-base font-medium text-gray-800 py-2 border-b border-gray-50" href="#">Plans</a>
          <a className="text-base font-medium text-gray-800 py-2 border-b border-gray-50" href="#">Company</a>
          <div className="flex flex-col gap-4 mt-4">
            <a className="flex items-center justify-between text-sm font-medium text-gray-900" href="#">
              Login
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a className="bg-primary text-center text-white text-sm font-medium px-6 py-3 rounded-full shadow-glow" href="#">
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;