import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';

const Header: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { name: 'About', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-6 transition-all duration-[3000ms] ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
        }`}
    >
      <header className="w-full max-w-[95%] md:max-w-[90%] bg-black/90 backdrop-blur-md rounded-sm px-6 h-16 flex items-center justify-between shadow-sm border border-white/10">

        {/* Left: Search */}
        <div className="flex items-center gap-2 text-white/70 hover:text-white cursor-pointer transition-colors group">
          <Search size={18} className="group-hover:scale-110 transition-transform duration-300" />
          <span className="text-sm font-bold tracking-wide">Search</span>
        </div>

        {/* Center: Brand */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <h1 className="font-sans text-2xl font-extrabold tracking-widest text-white uppercase">
            Talent
          </h1>
        </div>

        {/* Right: Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-white/70 hover:text-white transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Icon (Hidden on Desktop) */}
        <button className="md:hidden text-white">
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>

      </header>
    </div>
  );
};

export default Header;