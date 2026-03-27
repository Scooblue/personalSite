//import React from 'react';
import { Award, CheckCircle } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function CertsSection() {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
        <Award className="text-neon-cyan" size={20} />
        Verified_Credentials
      </h3>

      <div className="grid grid-cols-1 gap-3">
        {certifications.map((cert) => (
          /* IMPORTANT: 'group' class must be here */
          <div 
            key={cert.id}
            className="group relative p-4 border border-white/5 bg-white/[0.02] rounded-lg overflow-hidden hover:border-neon-cyan/30 transition-all"
          >
            {/* 1. THE SCAN LINE - Upgraded for visibility */}
            <div className="absolute inset-x-0 top-0 h-[2px] w-full z-20 pointer-events-none
                            bg-gradient-to-r from-transparent via-neon-cyan to-transparent
                            shadow-[0_0_12px_#00f0ff]
                            opacity-0 group-hover:opacity-100 group-hover:animate-scan" 
            />

            <div className="flex items-start gap-3 relative z-10">
              <CheckCircle size={16} className="text-neon-cyan mt-1 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">
                  {cert.name}
                </h4>
                <p className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-widest">
                  {cert.issuer} • {cert.date}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}