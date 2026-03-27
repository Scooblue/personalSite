import React from 'react';
import type { ElementType } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import StarBackground from './StarBackground'; 
import { Terminal, User, FileText, Cpu } from 'lucide-react';
import { ChessKnight } from './ChessIcon'; // Import your new icon

interface NavItemProps {
    to: string;
    // ElementType is the proper type for a component passed as a prop (e.g., Lucide icon)
    icon: ElementType; 
    label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon: Icon, label }) => (  
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 font-mono text-sm ${
        isActive
          ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 shadow-[0_0_10px_rgba(0,240,255,0.2)]"
          : "text-gray-400 hover:text-white hover:bg-white/5"
      }`
    }
  >
    <Icon size={16} />
    <span>{label}</span>
  </NavLink>
);

export default function Layout() {
  return (
    <div className="min-h-screen text-starlight font-sans selection:bg-neon-cyan selection:text-void">
      <StarBackground />
      
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-void/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="p-1 bg-neon-cyan/20 rounded border border-neon-cyan/50">
              <ChessKnight 
              size={28} 
              className="text-neon-cyan drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] 
               group-hover:scale-110 transition-transform duration-300" 
  />
  {/* The holographic 'scanning' line that passes over it */}
  <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
    <div className="w-full h-[2px] bg-neon-cyan/40 shadow-[0_0_10px_#00f0ff] 
                    absolute -top-full animate-[scan_2s_linear_infinite]" />
  </div>
  </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              Declan_<span className="text-neon-cyan">Coleman</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-1">
            <NavItem to="/" icon={Cpu} label="HQ" />
            <NavItem to="/projects" icon={Terminal} label="Projects" />
            <NavItem to="/about" icon={User} label="Me" />
            <NavItem to="/blog" icon={FileText} label="Intel" />
          </div>
        </div>
      </nav>

      {/* Page Content Injection */}
      <div className="pt-20 pb-10 px-6 max-w-7xl mx-auto">
        <Outlet />
      </div>
    </div>
  );
}