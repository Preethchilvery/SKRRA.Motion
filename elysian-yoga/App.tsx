import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const App: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
      // Browser policy: Autoplay with sound is usually blocked.
      // We try to play with sound first.
      videoRef.current.play().catch(error => {
        console.log("Autoplay with sound prevented:", error);
        // Fallback: Mute and play
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play().catch(e => console.error("Muted autoplay also failed", e));
        }
      });
    }
  }, []);

  return (
    <div className="font-body text-gray-900 dark:text-gray-100 bg-background-light min-h-screen transition-colors duration-300">
      {/* Background Wrapper */}
      <div className="relative min-h-screen w-full overflow-hidden">
        {/* Background Video */}
        <video
          ref={videoRef}
          playsInline
          autoPlay
          loop
          muted={false}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
        >
          <source src="/Video_Creation_Slow_Zoom_Bubbles.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>



        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <Hero />
        </div>
      </div>
    </div>
  );
};

export default App;