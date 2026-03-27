//import React from 'react';
import { Cpu } from 'lucide-react';
import { skills } from '../data/portfolioData';

export default function SkillsGraph() {
  return (
    <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-8">
        <Cpu className="text-neon-pink" size={20} />
        <h2 className="text-xl font-bold text-white tracking-tight">
          Proficiency_<span className="text-neon-pink">Data</span>
        </h2>
      </div>

      <div className="space-y-6">
        {skills.map((skill, i) => (
          <div key={i} className="group">
            {/* Label and Percentage Row */}
            <div className="flex justify-between items-end mb-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 group-hover:text-neon-cyan transition-colors">
                {skill.name}
              </span>
              <span className="text-xs font-mono text-neon-cyan/80">
                {skill.level}%
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
              <div 
                className="h-full bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-purple bg-[size:200%_auto] rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(0,240,255,0.2)]"
                style={{ 
                  width: `${skill.level}%`,
                  animation: 'gradient-shift 3s linear infinite' 
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}