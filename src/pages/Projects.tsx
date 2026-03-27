import { securityProjects } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';

import { Link } from 'react-router-dom';

export default function Projects() {
  return (
    <div className="relative z-10">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <span className="text-neon-cyan">//</span> Active_Operations
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {securityProjects.map((project) => (
          <Link 
            key={project.id} 
            to={`/writeup/${project.slug}`} 
            className="group relative p-6 border border-white/10 rounded-xl bg-void/40 hover:border-neon-cyan/40 transition-all hover:-translate-y-1 block hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
          >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <ExternalLink className="text-neon-cyan" size={20} />
            </div>
            
            <div className="mb-4">
                <span className={`text-[10px] font-mono px-2 py-1 rounded border ${
                    project.status === 'Live' ? 'border-green-500/50 text-green-400 bg-green-500/10' : 
                    project.status === 'Research' ? 'border-purple-500/50 text-purple-400 bg-purple-500/10' :
                    'border-gray-500/50 text-gray-400 bg-gray-500/10'
                }`}>
                    {project.status.toUpperCase()}
                </span>
            </div>

            <h3 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
                {project.title}
            </h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {project.desc}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs font-mono text-neon-pink bg-neon-pink/5 px-2 py-1 rounded border border-neon-pink/10">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}