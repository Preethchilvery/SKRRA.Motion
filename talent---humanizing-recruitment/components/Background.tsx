import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/Smooth_Character_Animation_for_Landing_Page.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default Background;