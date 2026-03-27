import React from "react";
import type { Project } from "@/types";
import { ExternalLink } from "lucide-react"; 

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative p-6 border border-white/10 rounded-xl bg-void/50 backdrop-blur-md overflow-hidden hover:border-neon-cyan/50 transition-all duration-300 flex flex-col justify-between">
      {/* Hover Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
            <h4 className="text-xl font-bold group-hover:text-neon-cyan transition-colors">
              {project.title}
            </h4>
            {project.link && <ExternalLink size={18} className="text-gray-500 group-hover:text-neon-cyan" />}
        </div>
        
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] uppercase tracking-wider font-mono text-neon-pink bg-neon-pink/10 px-2 py-1 rounded border border-neon-pink/20"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;