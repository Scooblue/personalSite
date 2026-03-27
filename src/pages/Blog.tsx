import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BPosts } from '../data/blogData';
import { Terminal, Filter, Calendar} from 'lucide-react';

export default function Blog() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // 1. Extract unique tags from all posts
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    BPosts.forEach(post => post.tags?.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, []);

  // 2. Filter posts based on selection
  const filteredPosts = useMemo(() => {
    if (!activeTag) return BPosts;
    return BPosts.filter(post => post.tags?.includes(activeTag));
  }, [activeTag]);

  return (
    <div className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background Layers (Ensure these match index.css) */}
      <div className="stars-overlay" />
      <div className="nebula-vibe" />

      <main className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* --- SECTION 1: HERO HEADER --- */}
        <header className="mb-16">
          <div className="flex items-center gap-3 text-neon-cyan font-mono text-[10px] tracking-[0.4em] mb-4">
            <Terminal size={14} />
            <span>NODE_DIRECTORY // {BPosts.length} ENTRIES</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter glitch-hover transition-all">
            Blog<span className="text-neon-cyan">_</span>Intel
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl font-light italic leading-relaxed">
            Archive of technical research, vulnerability analysis, and network defense strategies decrypted for public access.
          </p>
        </header>

        {/* --- SECTION 2: FILTER BAR --- */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-4 p-2 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
            <div className="px-4 py-2 border-r border-white/10 flex items-center gap-2 text-gray-500 font-mono text-[10px] uppercase tracking-widest">
              <Filter size={12} /> Filter_By:
            </div>
            
            <button
              onClick={() => setActiveTag(null)}
              className={`px-4 py-1.5 rounded-xl font-mono text-[10px] transition-all uppercase tracking-widest
                ${!activeTag 
                  ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.2)]' 
                  : 'text-gray-500 hover:text-white border border-transparent'}`}
            >
              All_Logs
            </button>

            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-1.5 rounded-xl font-mono text-[10px] transition-all uppercase tracking-widest
                  ${activeTag === tag 
                    ? 'bg-neon-purple/20 text-neon-purple border border-neon-purple/40 shadow-[0_0_15px_rgba(112,0,255,0.2)]' 
                    : 'text-gray-500 hover:text-white border border-transparent'}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* --- SECTION 3: ARTICLE LIST --- */}
        <div className="grid gap-6">
          {filteredPosts.map((post) => (
            <Link 
              key={post.slug} 
              to={`/writeup/${post.slug}`}
              className="group relative block"
            >
              {/* Card Background & Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-purple/0 via-neon-cyan/0 to-neon-pink/0 group-hover:from-neon-purple/20 group-hover:via-neon-cyan/20 group-hover:to-neon-pink/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              <div className="relative bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-start transition-all group-hover:translate-x-2 group-hover:bg-white/[0.05]">
                
                {/* Meta Data */}
                <div className="flex flex-col gap-4 min-w-[120px]">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-neon-pink uppercase">
                    <Calendar size={12} />
                    {post.date}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-mono text-gray-500 uppercase border border-white/10 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors uppercase italic tracking-tighter">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed mb-4 italic">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gray-600 group-hover:text-neon-cyan uppercase tracking-widest transition-colors">
                    Access_Full_Packet <span className="translate-x-0 group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {filteredPosts.length === 0 && (
            <div className="p-20 text-center border border-dashed border-white/10 rounded-3xl">
              <p className="text-neon-pink font-mono text-sm animate-pulse">
                [!] NO_RESULTS_FOUND_FOR_QUERY
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}