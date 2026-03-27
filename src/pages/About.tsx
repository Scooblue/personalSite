import SkillsGraph from '../components/SkillsGraph';
import CertsSection from '../components/CertsSection'; // Import the new section
import { experience } from '../data/portfolioData';

export default function About() {
  return (
    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
      
      {/* Left Col: Experience Timeline (7/12) */}
      <div className="lg:col-span-7">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <span className="text-neon-purple">//</span> Deployment_History
        </h2>
        
        <div className="relative border-l border-white/10 ml-3 space-y-12">
          {experience.map((job) => (
            <div key={job.id} className="relative pl-8 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-void border border-gray-500 group-hover:border-neon-cyan group-hover:bg-neon-cyan transition-colors" />
              
              <h3 className="text-xl font-bold text-white">{job.role}</h3>
              <div className="flex justify-between items-center mb-2">
                <span className="text-neon-cyan font-mono text-sm">{job.company}</span>
                <span className="text-gray-500 font-mono text-xs">{job.period}</span>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                {job.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Col: Stats & Credentials (5/12) */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-10">
          
          {/* Skills Visualization */}
          <div>
            <SkillsGraph />
          </div>

          {/* Certifications - Injected directly under Skills */}
          <div className="pt-6 border-t border-white/5">
            <CertsSection />
          </div>

        </div>
      </div>
    </div>
  );
}