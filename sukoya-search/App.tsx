import React, { useState, useEffect, useRef } from 'react';
import { Globe, ArrowRight, Loader2 } from 'lucide-react';
import { generatePoeticInsight } from './services/geminiService';
import BackgroundVideo from './Video_Animation_For_Website_Landing_Page.mp4';

// --- Components ---

// 1. Text Scramble Component (The "Decryption" Effect)
const ScrambleText: React.FC<{ text: string; className?: string; delay?: number }> = ({ text, className, delay = 0 }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovered, setIsHovered] = useState(false);
  const chars = "!@#$%^&*()_+~`|{}[]:;?><,./-=";

  useEffect(() => {
    let interval: any;
    if (isHovered) {
      let iteration = 0;
      interval = setInterval(() => {
        setDisplayText(prev =>
          text.split("").map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          }).join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }
        iteration += 1 / 2; // Speed of decoding
      }, 30);
    } else {
      setDisplayText(text);
    }
    return () => clearInterval(interval);
  }, [isHovered, text]);

  return (
    <span
      className={`inline-block opacity-0 animate-dust ${className}`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {displayText}
    </span>
  );
};

// 2. Custom Cursor Component (The "Fluid" Feel)
const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        // Slight delay for the ring happens via CSS transition or we can do lerp here. 
        // For simplicity and performance, we'll use a direct follow with CSS transition on the element itself
        ringRef.current.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-50 mix-blend-difference" style={{ marginTop: '-4px', marginLeft: '-4px' }} />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white/40 rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out mix-blend-difference"
      />
    </>
  );
};

// 3. Ambient Particles (The "Atmosphere")
const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number, y: number, size: number, speedY: number, opacity: number }[] = [];
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speedY: Math.random() * 0.5 + 0.1,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y -= p.speedY;
        if (p.y < 0) p.y = canvas.height;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10 opacity-60" />;
}


// --- Main App ---

const App: React.FC = () => {
  const [insight, setInsight] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setMousePosition({
      x: (clientX / window.innerWidth) * 100,
      y: (clientY / window.innerHeight) * 100,
    });
  };

  const handleInfinityClick = async () => {
    if (isLoading) return;
    setIsLoading(true);
    const text = await generatePoeticInsight("the discovery of knowledge and digital searching");
    setInsight(text);
    setIsLoading(false);
  };

  useEffect(() => {
    handleInfinityClick();
  }, []);

  return (
    <main
      className="relative w-full h-screen overflow-hidden bg-[#050505] selection:bg-white/30 cursor-none"
      onMouseMove={handleMouseMove}
    >
      <CustomCursor />

      {/* Film Grain Overlay */}
      <div className="bg-grain" />

      {/* Ambient Particle Layer */}
      <ParticleField />

      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <video
          src={BackgroundVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{
            filter: 'contrast(1.1) saturate(1.2)', // Adjusted for vibrancy
            transform: `scale(1) translate(${(mousePosition.x - 50) * -0.02}px, ${(mousePosition.y - 50) * -0.02}px)`
          }}
        />

        {/* Vignette & Gradient Overlays - REMOVED for clear video visibility */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c10]/40 via-transparent to-[#0a0c10]/90" /> */}
        {/* <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent opacity-80" /> */}
        {/* <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#000000]/80" /> */}
      </div>

      {/* Dynamic Lighting Effect */}
      <div
        className="absolute z-10 w-[400px] h-[400px] bg-blue-100/10 rounded-full blur-[100px] pointer-events-none transition-all duration-1000 ease-out"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.15
        }}
      />

      {/* Content Container */}
      <div className="relative z-20 w-full h-full flex flex-col justify-between p-6 md:p-10 lg:p-14">

        {/* Top Section */}
        <header className="flex justify-between items-start">
          <div className="flex flex-col select-none">
            <h2
              className="text-black text-xl md:text-2xl font-sans font-medium tracking-wide mb-1 opacity-0 animate-dust"
              style={{ animationDelay: '100ms' }}
            >
              search like
            </h2>

            <div className="relative group cursor-none" onClick={handleInfinityClick}>
              <h1
                className="font-serif italic text-5xl md:text-7xl lg:text-8xl text-black leading-[0.9] tracking-tight transition-all duration-700 hover:text-gray-800 drop-shadow-2xl opacity-0 animate-dust"
                style={{ animationDelay: '300ms' }}
              >
                never before
              </h1>
              {/* Interaction Hint */}
              <div className="absolute -right-6 top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
              </div>
            </div>

            {/* AI Insight Section */}
            <div
              className="mt-6 h-8 flex items-center opacity-0 animate-dust"
              style={{ animationDelay: '500ms' }}
            >
              {isLoading ? (
                <div className="flex items-center gap-2 text-black/50 text-base font-mono">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>querying the unknown...</span>
                </div>
              ) : (
                <p className="text-black font-serif italic text-xl md:text-2xl transition-all duration-1000 max-w-md border-l-2 border-black/40 pl-4 drop-shadow-lg font-medium">
                  {insight}
                </p>
              )}
            </div>
          </div>

          {/* Top Right Actions */}
          <div className="flex items-center gap-4 md:gap-8">
            <a
              href="#"
              className="hidden md:flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-black hover:text-gray-700 transition-colors group drop-shadow-md opacity-0 animate-dust"
              style={{ animationDelay: '700ms' }}
            >
              <ScrambleText text="join the community" delay={700} />
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>

            {/* Logo */}
            <div
              className="opacity-0 animate-dust hover:scale-105 transition-all duration-300"
              style={{ animationDelay: '800ms' }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-black/30 flex items-center justify-center backdrop-blur-md bg-white/10 cursor-pointer hover:bg-white/20 transition-colors shadow-lg">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Bottom Section */}
        <footer className="absolute bottom-0 left-0 w-full flex flex-col md:flex-row justify-between items-end md:items-center text-sm md:text-base text-black font-sans tracking-widest uppercase gap-6 md:gap-0 border-t border-black/10 p-6 md:p-10 bg-white/10 backdrop-blur-md">

          <div
            className="flex items-center gap-3 group cursor-pointer hover:text-gray-700 transition-colors opacity-0 animate-dust"
            style={{ animationDelay: '1000ms' }}
          >
            <Globe className="w-5 h-5 opacity-90 group-hover:rotate-12 transition-transform duration-500" />
            <ScrambleText text="sukoya.search" delay={1000} className="font-semibold tracking-[0.2em] drop-shadow-md" />
          </div>

          <div
            className="font-mono text-black hidden md:block opacity-0 animate-dust hover:opacity-100 transition-opacity duration-500 drop-shadow-sm font-medium"
            style={{ animationDelay: '1200ms' }}
          >
            29.5345° N, 35.4219° E
          </div>

          <div className="flex items-center gap-6 md:gap-10 font-semibold text-black">
            {['images', 'videos', 'news'].map((item, index) => (
              <span
                key={item}
                className="hover:text-gray-700 transition-colors cursor-pointer flex items-center gap-2 group drop-shadow-md"
              >
                <ScrambleText text={item} delay={1400 + (index * 150)} />
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </span>
            ))}
          </div>

        </footer>
      </div>
    </main>
  );
};

export default App;