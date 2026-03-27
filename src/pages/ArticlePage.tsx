import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { securityProjects } from '../data/portfolioData';
import { BPosts } from '../data/blogData';
import type { ContentItem, Project, BlogPost } from '../types'; 
import { ArrowLeft, Clock, ShieldAlert, Terminal, Copy, Check } from 'lucide-react';

const getReadingTime = (text: string) => {
  const words = text.trim().split(/\s+/).length;
  return `${Math.ceil(words / 225)} MIN READ`;
};

const isProject = (item: ContentItem): item is Project => item.type === "Project";

const CodeBlock = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const [copied, setCopied] = useState(false);
  const codeString = String(children || "").replace(/\n$/, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-8">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-purple/20 via-neon-cyan/20 to-neon-pink/20 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
      <div className="relative bg-[#030014]/80 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5 font-mono text-[10px]">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-neon-pink/50 shadow-[0_0_5px_#ff00aa]"></div>
            <div className="w-2 h-2 rounded-full bg-neon-purple/50 shadow-[0_0_5px_#7000ff]"></div>
            <div className="w-2 h-2 rounded-full bg-neon-cyan/50 shadow-[0_0_5px_#00f0ff]"></div>
          </div>
          <button onClick={handleCopy} className="text-gray-500 hover:text-neon-cyan transition-colors">
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
        </div>
        <pre className="p-6 overflow-x-auto scrollbar-thin scrollbar-thumb-white/10">
          <code className={`${className} font-mono text-sm leading-relaxed text-gray-300`}>{children}</code>
        </pre>
      </div>
    </div>
  );
};

export default function ArticlePage() {
  const { slug } = useParams();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [streamedContent, setStreamedContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(true);

  const allContent = useMemo(() => [...securityProjects, ...BPosts] as ContentItem[], []);
  const article = allContent.find(item => item.slug === slug);

  const triggerGlitch = useCallback(() => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 300);
  }, []);

  // HIGH-SPEED STREAMER LOGIC
  useEffect(() => {
    if (!article?.content) return;
    
    // Using requestAnimationFrame to "cleanly" reset state before the timer starts
    // This resolves the "cascading render" warning by scheduling the update
    const frameId = requestAnimationFrame(() => {
      setStreamedContent('');
      setIsStreaming(true);
    });

    let index = 0;
    const fullText = article.content;
    
    // 8ms interval + 60 char chunks = very aggressive, noticeable "slam" effect
    const interval = setInterval(() => {
      setStreamedContent(fullText.slice(0, index + 60));
      index += 60;
      
      if (index >= fullText.length) {
        setIsStreaming(false);
        clearInterval(interval);
      }
    }, 8);

    return () => {
      cancelAnimationFrame(frameId);
      clearInterval(interval);
    };
  }, [slug, article?.content]);

  useEffect(() => {
    const updateScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((window.scrollY / scrollHeight) * 100);
    };
    window.addEventListener("scroll", updateScroll);
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => triggerGlitch(), 100);
    return () => clearTimeout(timer);
  }, [triggerGlitch]);

  if (!article || !article.content) return <div className="p-20 text-neon-pink font-mono">[!] DATA_PACKET_LOST</div>;

  const summary = isProject(article) ? article.desc : (article as BlogPost).excerpt;
  const stats = getReadingTime(article.content);
  const tocHeaders = article.content.split('\n').filter(l => l.startsWith('## ')).map(l => l.replace('## ', '').trim());

  return (
    <div className="relative min-h-screen">
      <div className="stars-overlay" />
      <div className="nebula-vibe" />

      {/* HUD: Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[100] bg-white/5">
        <div 
          className="h-full bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink shadow-[0_0_15px_#00f0ff] transition-all duration-75" 
          style={{ width: `${scrollProgress}%` }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="hidden lg:block w-64 sticky top-32 h-fit">
            <div className="relative p-6 rounded-2xl bg-[#030014]/40 border border-white/10 backdrop-blur-xl">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent"></div>
              <p className="text-[10px] font-mono text-neon-cyan uppercase tracking-[0.3em] mb-6 font-bold opacity-60">Directory_Index</p>
              <div className="space-y-4">
                {tocHeaders.map((header) => (
                  <a 
                    key={header} 
                    href={`#${header.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={triggerGlitch}
                    className="block text-[11px] text-gray-500 hover:text-neon-cyan transition-all font-mono uppercase border-l border-white/10 pl-4 hover:border-neon-cyan"
                  >
                    {header}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1 max-w-3xl">
            <header className="mb-20">
              <Link to={isProject(article) ? "/projects" : "/blog"} className="inline-flex items-center gap-2 text-gray-500 hover:text-neon-cyan mb-12 font-mono text-[10px] uppercase tracking-tighter transition-colors">
                <ArrowLeft size={14} /> // RETURN_TO_SYSTEM
              </Link>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-[10px] font-mono text-neon-purple uppercase shadow-[0_0_10px_rgba(112,0,255,0.2)]">
                  <Clock size={12} /> {stats}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
              </div>

              <h1 
                onMouseEnter={triggerGlitch}
                className={`text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter mb-10 uppercase italic transition-all ${isGlitching ? 'glitch-hover' : ''}`}
              >
                {article.title}<span className="text-neon-cyan animate-pulse">_</span>
              </h1>
              
              <div className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-neon-cyan opacity-50 shadow-[0_0_15px_#00f0ff]"></div>
                <ShieldAlert className="absolute top-4 right-4 text-white/5 group-hover:text-neon-pink transition-colors" size={40} />
                <p className="text-2xl text-gray-300 font-light leading-relaxed italic border-l-2 border-neon-purple pl-6">
                  {summary}
                </p>
              </div>
            </header>

            <article className="prose prose-invert max-w-none 
              prose-h2:text-white prose-h2:uppercase prose-h2:italic prose-h2:tracking-tighter prose-h2:border-b prose-h2:border-white/5 prose-h2:pb-4
              prose-p:text-gray-400 prose-p:text-lg prose-p:leading-relaxed prose-p:mb-8
              prose-strong:text-neon-cyan prose-strong:font-bold
              prose-pre:bg-transparent prose-pre:p-0 prose-pre:m-0">
              
              <ReactMarkdown 
                components={{
                  h2: ({children}) => {
                    const id = String(children).toLowerCase().replace(/\s+/g, '-');
                    return <h2 id={id} className="scroll-mt-32">{children}</h2>;
                  },
                  code: ({ className, children, ...props }) => {
                    const isInline = !className?.includes('language-');
                    return isInline 
                      ? <code className="text-neon-pink bg-white/5 px-1.5 py-0.5 rounded" {...props}>{children}</code>
                      : <CodeBlock className={className}>{children}</CodeBlock>;
                  }
                }}
              >
                {streamedContent}
              </ReactMarkdown>

              {isStreaming && (
                <div className="mt-8 flex items-center gap-3 text-neon-cyan font-mono text-xs tracking-widest animate-pulse">
                  <Terminal size={14} />
                  <span>DECRYPTING_DATA_STREAM...</span>
                </div>
              )}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}