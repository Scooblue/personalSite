"use client";

// StarBackground.tsx
import React from "react";

const StarBackground: React.FC = () => {
  return (
    /* We change z-[-1] to z-[0] and ensure it has no parent colors blocking it */
    <div className="fixed inset-0 z-0 overflow-hidden bg-void pointer-events-none">
      
      {/* Nebula Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-neon-purple/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse-glow [animation-delay:2s]" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      {/* Stars - Increased opacity for the test */}
      <div className="absolute inset-0 stars-overlay opacity-100 animate-spin-slow" />
    </div>
  );
};

export default StarBackground;


/*import React from "react";

const StarBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-void">
      {/* Nebula Gradients }
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-neon-purple/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-neon-cyan/20 rounded-full blur-[100px] animate-pulse-glow delay-1000" />

      {/* Grid Overlay }
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" 
      />
      
      {/* Stars (CSS fallback or simple div) }
      <div className="absolute inset-0 bg-[url('/stars.png')] opacity-20 animate-spin-slow mix-blend-screen" />
    </div>
  );
};

export default StarBackground; */