import { motion, AnimatePresence, useInView } from "framer-motion";
import { Trophy, Code, Award, GitPullRequest, Flame, Star, GitBranch, ExternalLink, Users, Crown, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

/* ───────────────────────────────────────────
   Animated Counter Hook
   ─────────────────────────────────────────── */
const useCounter = (end: number, duration = 2000, start = 0, inView = false) => {
  const [count, setCount] = useState(start);
  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    let raf: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(start + (end - start) * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, start, inView]);
  return count;
};

/* ───────────────────────────────────────────
   Spotlight Card Wrapper
   ─────────────────────────────────────────── */
const SpotlightCard = ({
  children,
  className = "",
  style = {},
  glowColor = "rgba(255, 255, 255, 0.1)",
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowColor?: string;
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-3xl shrink-0 w-full ${className}`}
      style={{
        ...style,
        backgroundColor: "rgba(16, 29, 50, 0.7)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
        }}
      />
      {children}
    </motion.div>
  );
};

/* ───────────────────────────────────────────
   Main Component - Horizontal Slider
   ─────────────────────────────────────────── */
const AchievementsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });
  const [activeTab, setActiveTab] = useState(0);

  // Animated counters mapped to her exact stats
  const dsaCount = useCounter(325, 2000, 0, isInView);
  const streakCount = useCounter(59, 2200, 0, isInView);
  const prCount = useCounter(3, 1500, 0, isInView);

  const tabs = [
    { id: 0, title: "LeetCode Elite", color: "#22d3ee", icon: Code },
    { id: 1, title: "Cyber Siege", color: "#f59e0b", icon: Trophy },
    { id: 2, title: "Open Source", color: "#8b5cf6", icon: GitBranch },
    { id: 3, title: "Dean's List", color: "#ffffff", icon: Award },
    { id: 4, title: "Teach Leader", color: "#f472b6", icon: Crown },
  ];

  const activeColor = tabs[activeTab].color;

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="hero-bg relative py-20 md:py-32 px-4 md:px-8 min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Ambient background that changes color based on active tab */}
      <motion.div
        animate={{ background: activeColor }}
        transition={{ duration: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[200px] pointer-events-none opacity-10"
      />

      <div className="max-w-[80rem] mx-auto w-full relative z-10 flex flex-col pt-12">
        
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black mb-4 text-white uppercase tracking-tight">
            NOTABLE <span className="gradient-text">MILESTONES</span>
          </h2>
          <p className="text-xs md:text-sm tracking-[0.3em] font-mono text-slate-400 uppercase">
            The Impact I've Made
          </p>
        </div>

        {/* ═══ NAVIGATION TABS ═══ */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 md:gap-3 px-4 md:px-6 py-3 rounded-full text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 border backdrop-blur-md`}
                style={{
                  backgroundColor: isActive ? `${tab.color}15` : "rgba(255,255,255,0.03)",
                  borderColor: isActive ? `${tab.color}50` : "rgba(255,255,255,0.1)",
                  color: isActive ? tab.color : "rgba(255,255,255,0.5)",
                  boxShadow: isActive ? `0 0 20px ${tab.color}20` : "none",
                }}
              >
                <tab.icon size={16} style={{ color: isActive ? tab.color : "currentColor" }} />
                <span className="hidden sm:inline">{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* ═══ SHOWCASE SLIDER ═══ */}
        <div className="relative w-full min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {activeTab === 0 && (
              <SpotlightCard
                key="tab-0"
                className="p-8 md:p-12 lg:p-16"
                style={{ border: "1px solid rgba(34, 211, 238, 0.2)" }}
                glowColor="rgba(34, 211, 238, 0.2)"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 relative z-10 border-b border-white/5 pb-8">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center bg-[#22d3ee]/10 border border-[#22d3ee]/20 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
                      <Code size={32} style={{ color: "#22d3ee" }} />
                    </div>
                    <div>
                      <h3 className="font-serif font-black text-white text-3xl md:text-4xl tracking-tight mb-2 uppercase">
                        Contest Rating 1652
                      </h3>
                      <p className="text-xs md:text-sm font-mono tracking-widest uppercase text-slate-400">
                        Top 17.2% Globally
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://leetcode.com/u/BhumikaN_31/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-6 py-3 rounded-full text-xs font-mono font-bold tracking-widest uppercase border border-[#22d3ee]/30 text-[#22d3ee] flex items-center gap-3 hover:bg-[#22d3ee] hover:text-[#0a1628] transition-colors"
                  >
                    View Profile <ExternalLink size={14} />
                  </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10 relative z-10">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-2">
                      <Flame size={24} className="text-orange-500" />
                      <span className="text-3xl md:text-4xl font-black font-mono text-white">{streakCount}</span>
                    </div>
                    <span className="text-[10px] md:text-xs uppercase tracking-widest font-mono text-slate-500 border-t border-white/10 pt-2">Max Streak</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-2">
                      <Code size={24} className="text-[#22d3ee]" />
                      <span className="text-3xl md:text-4xl font-black font-mono text-[#22d3ee]">{dsaCount}</span>
                    </div>
                    <span className="text-[10px] md:text-xs uppercase tracking-widest font-mono text-slate-500 border-t border-white/10 pt-2">Total Solved</span>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-2xl md:text-3xl font-black font-mono text-white mb-2 pt-1.5">266</span>
                     <span className="text-[10px] md:text-xs uppercase tracking-widest font-mono text-slate-500 border-t border-white/10 pt-2">Active Days</span>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex flex-col gap-2">
                      {["Easy 148", "Med 221", "Hard 26"].map((lvl, i) => (
                        <span key={i} className={`px-3 py-1.5 rounded-md text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-white/10 w-max ${i===0?'text-green-400':i===1?'text-yellow-400':'text-red-400'}`}>
                          {lvl}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="relative z-10 p-6 md:p-8 bg-black/40 rounded-3xl border border-white/5 overflow-hidden group">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase text-slate-500">
                      Activity Heatmap
                    </h4>
                    <span className="text-[10px] font-mono text-[#22d3ee]/60">1,429 Submissions / Year</span>
                  </div>
                  
                  <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
                    <img 
                      src="/leetcode-heatmap.png" 
                      alt="LeetCode Activity Heatmap"
                      className="min-w-[700px] h-auto opacity-80 group-hover:opacity-100 transition-opacity rounded-xl"
                    />
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/40 to-transparent pointer-events-none" />
                </div>
              </SpotlightCard>
            )}

            {activeTab === 1 && (
              <SpotlightCard
                key="tab-1"
                className="p-8 md:p-12 lg:p-16 flex flex-col md:flex-row gap-12"
                style={{ border: "1px solid rgba(245, 158, 11, 0.2)" }}
                glowColor="rgba(245, 158, 11, 0.2)"
              >
                <div className="w-full md:w-1/3 flex flex-col items-center justify-center text-center relative z-10 p-8 bg-orange-500/5 rounded-3xl border border-orange-500/10 mb-8 md:mb-0">
                   <div className="bg-black/40 rounded-full w-40 h-40 flex items-center justify-center border-4 border-orange-500/30 shadow-[0_0_50px_rgba(245,158,11,0.15)] mb-6 relative">
                     <p className="text-7xl font-black font-serif text-orange-500 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                       2<sup className="text-3xl">nd</sup>
                     </p>
                     <motion.div
                       animate={{ rotate: 360 }}
                       transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                       className="absolute inset-[-10px] border border-orange-500/30 rounded-full border-dashed"
                     />
                   </div>
                   <h3 className="text-2xl font-black tracking-widest uppercase text-white font-mono">Bug Bounty Elite</h3>
                </div>
                
                <div className="w-full md:w-2/3 flex flex-col justify-center relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase w-max mb-6 text-orange-400">
                    <Trophy size={14} /> Hackathon Winner
                  </div>
                  <h4 className="font-serif font-black text-white text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6 uppercase">
                    Cyber Siege
                  </h4>
                  <p className="text-slate-300 font-sans leading-relaxed text-base md:text-lg lg:text-xl max-w-2xl mb-8">
                    Secured 2nd overall rank by successfully identifying, exploiting, and reporting critical vulnerabilities in a high-pressure, time-constrained competitive environment against dozens of top-tier cyber teams.
                  </p>
                  <div className="flex gap-4">
                    {["Vulnerability Assessment", "Exploitation", "CTF Strategy"].map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-400">{tag}</span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            )}

            {activeTab === 2 && (
              <SpotlightCard
                key="tab-2"
                className="p-8 md:p-12 lg:p-16 flex flex-col items-center text-center"
                style={{ border: "1px solid rgba(139, 92, 246, 0.2)" }}
                glowColor="rgba(139, 92, 246, 0.2)"
              >
                 <div className="flex flex-col items-center justify-center relative z-10 mb-12 w-full max-w-3xl">
                   <div className="w-20 h-20 rounded-3xl flex items-center justify-center bg-purple-500/10 border border-purple-500/20 shadow-[0_0_50px_rgba(139,92,246,0.15)] mb-8">
                     <GitBranch size={40} className="text-purple-400" />
                   </div>
                   <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase mb-4 text-purple-400">
                     <Star size={14} className="fill-purple-400" /> GSSoC '24 Selection
                   </div>
                   <h3 className="font-serif font-black text-white text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6 uppercase">
                     Open Source Engine
                   </h3>
                   <p className="text-slate-300 font-sans leading-relaxed text-base md:text-lg">
                     A core contributor during GirlScript Summer of Code 2024, driving architectural improvements and delivering robust code across multiple open-source repositories in a massive community-driven program.
                   </p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full relative z-10 max-w-4xl">
                   {[
                     { val: prCount, suf: "", lbl: "PRs MERGED", clr: "#4ade80" }, 
                     { val: 20, suf: "TOP", lbl: "LEADERBOARD %", clr: "#a855f7" }, 
                     { val: 500, suf: "+", lbl: "COMMITS", clr: "#60a5fa" }
                   ].map((s, i) => (
                     <div key={i} className="flex flex-col bg-black/40 border border-purple-500/10 p-8 rounded-2xl items-center justify-center relative overflow-hidden group">
                       <span className="text-5xl font-black font-mono mb-2" style={{ color: s.clr }}>
                         {s.suf === "TOP" ? `TOP ${s.val}%` : s.val === 500 ? "400+" : `${s.val}${s.suf}`}
                       </span>
                       <span className="text-[10px] lg:text-xs font-mono tracking-[0.2em] font-bold text-slate-400 uppercase">{s.lbl}</span>
                     </div>
                   ))}
                 </div>
              </SpotlightCard>
            )}

            {activeTab === 3 && (
              <SpotlightCard
                key="tab-4"
                className="p-8 md:p-12 lg:p-24 flex flex-col items-center justify-center text-center overflow-hidden min-h-[400px]"
                style={{ border: "1px solid rgba(255, 255, 255, 0.15)" }}
                glowColor="rgba(255, 255, 255, 0.15)"
              >
                {/* Massive subtle background icon */}
                <Award className="absolute -right-20 -bottom-20 w-[600px] h-[600px] text-white/[0.02] pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center gap-4 max-w-3xl">
                   <div className="px-6 py-2 rounded-full border border-white/20 bg-white/5 text-[10px] md:text-xs uppercase font-mono tracking-[0.2em] font-bold text-white mb-4">
                      Academic Excellence
                   </div>
                   <h3 className="text-5xl md:text-6xl lg:text-7xl font-black font-serif text-white tracking-tighter mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                     DEAN'S LIST<br/>HONORS
                   </h3>
                   <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mb-6" />
                   <p className="text-lg md:text-xl lg:text-2xl text-slate-300 tracking-wide font-sans leading-relaxed">
                     Officially recognized among the <strong className="text-white">Top 10%</strong> of the academic class. Demonstrating extreme rigor and unyielding commitment to fundamental computer science principles and engineering mathematics.
                   </p>
                </div>
              </SpotlightCard>
            )}
            {activeTab === 4 && (
              <SpotlightCard
                key="tab-5"
                className="p-8 md:p-12 lg:p-24 flex flex-col items-center justify-center text-center overflow-hidden min-h-[400px]"
                style={{ border: "1px solid rgba(244, 114, 182, 0.2)" }}
                glowColor="rgba(244, 114, 182, 0.2)"
              >
                <Crown size={120} className="absolute -right-20 -bottom-20 text-pink-500/[0.03] pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-4 max-w-3xl">
                   <div className="px-6 py-2 rounded-full border border-pink-500/20 bg-pink-500/5 text-[10px] md:text-xs uppercase font-mono tracking-[0.2em] font-bold text-pink-400 mb-4">
                      Strategic Leadership
                   </div>
                   <h3 className="text-5xl md:text-6xl lg:text-7xl font-black font-serif text-white tracking-tighter mb-6 uppercase">
                     WomenToCode <br/>Teach Leader
                   </h3>
                   <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent mb-6" />
                   <p className="text-lg md:text-xl lg:text-2xl text-slate-300 tracking-wide font-sans leading-relaxed mb-8">
                     Spearheaded the full-scale development and launch of the <strong className="text-pink-400">WomenToCode</strong> community platform, creating a digital sanctuary for female developers worldwide. Lead technical architectures while fostering an inclusive ecosystem for global collaboration.
                   </p>
                   
                   <motion.a 
                    href="https://womentocode.me/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 px-8 py-4 rounded-full bg-pink-600/20 border border-pink-500/40 text-pink-100 font-mono text-sm uppercase tracking-widest hover:bg-pink-500/30 transition-all shadow-[0_0_30px_rgba(244,114,182,0.15)] group"
                   >
                     Explore Platform <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </motion.a>
                </div>
              </SpotlightCard>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default AchievementsSection;
