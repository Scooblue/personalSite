import { Terminal, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

// --- SUB-COMPONENT: MOUSE HUD ---
const MouseHUD = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <div 
        className="absolute w-full h-[1px] bg-neon-cyan/10" 
        style={{ top: mousePos.y, transition: 'top 0.1s ease-out' }}
      />
      <div 
        className="absolute h-full w-[1px] bg-neon-cyan/10" 
        style={{ left: mousePos.x, transition: 'left 0.1s ease-out' }}
      />
      <div 
        className="absolute font-mono text-[8px] text-neon-cyan/40 px-2 flex flex-col"
        style={{ 
          top: mousePos.y + 20, 
          left: mousePos.x + 20,
          transition: 'all 0.15s ease-out' 
        }}
      >
        <span>LAT: {mousePos.x}.002</span>
        <span>LNG: {mousePos.y}.991</span>
        <span className="text-neon-purple/40">S_STATUS: ACTIVE</span>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="bg-[#00000] min-h-screen relative overflow-hidden">
      {/* BACKGROUND EFFECTS */}
      <div className="scanline z-20" />
      <div className="stars-overlay" />
      <div className="nebula-vibe" />
      
      {/* INTERACTIVE HUD */}
      <MouseHUD />
      
      {/* Main Container - Opacity is now 100 by default */}
      <div className="opacity-100 transition-opacity duration-1000">
        <main className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pt-20 pb-20">
          
          {/* Badge - Glitch appear is still nice on load */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-neon-purple/30 bg-neon-purple/5 mb-6 glitch-appear">
            <div className="w-2 h-2 rounded-full bg-neon-purple animate-ping" />
            <span className="text-neon-purple text-xs font-mono tracking-widest uppercase">
              System Secure // Ready
            </span>
          </div>

          {/* Hero Title */}
          <h1 className="fluid-headline text-5xl md:text-8xl font-black mb-6 tracking-tighter text-white italic glitch-appear">
            DEFENDING THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple">
              DIGITAL
              <span className="glitch-underscore ml-2">_</span>
              PERIMETER
            </span>
          </h1>

          <p className="max-w-2xl text-gray-400 text-lg mb-10 leading-relaxed font-light italic opacity-100 translate-y-0 transition-all">
            InfoSec Specialist focused on <span className="text-neon-cyan">Threat Intelligence</span>, <span className="text-neon-cyan">Red Teaming</span>, and <span className="text-neon-cyan">Incident Response</span>. 
            <span className="block mt-2 font-mono text-sm text-white/40">DECRYPTING CHAOTIC LOGS INTO ACTIONABLE INTEL...</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 opacity-100 translate-y-0 transition-all">
            <Link to="/projects" className="group flex items-center justify-center gap-2 px-8 py-4 bg-neon-cyan text-void font-bold rounded-xl hover:shadow-[0_0_30px_#00F0FF] transition-all hover:-rotate-1">
              EXECUTE_OPERATIONS
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
            <Link to="/about" className="px-8 py-4 border border-white/10 rounded-xl hover:bg-white/5 transition-all font-mono text-sm flex items-center justify-center text-white backdrop-blur-sm">
              [ ACCESS_DOSSIER ]
            </Link>
          </div>

          {/* Quick Stats Grid - Using the Glass Card style we built */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full max-w-5xl opacity-100 translate-y-0 transition-all">
            {[
              { label: "Systems Hardened", val: "50+", icon: ShieldCheck, color: "text-neon-cyan", border: "border-neon-cyan/20" },
              { label: "Uptime Maintained", val: "99.9%", icon: Lock, color: "text-neon-purple", border: "border-neon-purple/20" },
              { label: "Threats Analyzed", val: "10k+", icon: Terminal, color: "text-neon-pink", border: "border-neon-pink/20" },
            ].map((stat, i) => (
              <div 
                key={i} 
                className={`glass-card group p-8 border ${stat.border} rounded-3xl transition-all duration-500 hover:-translate-y-2`}
              >
                <div className={`mb-4 inline-block p-4 rounded-2xl bg-void/50 border border-white/5 ${stat.color} group-hover:shadow-[0_0_20px_currentColor] transition-all`}>
                  <stat.icon size={28} />
                </div>
                <h3 className="text-5xl font-black text-white mb-1 tracking-tighter italic">
                  {stat.val}
                </h3>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.3em]">
                  {stat.label}
                </p>
                <div className="mt-6 h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* FOOTER COORDINATES */}
      <div className="fixed bottom-6 left-6 font-mono text-[8px] text-white/20 z-20">
        LOC_REF: 40.7128° N, 74.0060° W // SECURITY_LEVEL: ALPHA
      </div>
    </div>
  );
}