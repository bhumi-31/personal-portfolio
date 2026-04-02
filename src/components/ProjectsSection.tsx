import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    subtitle: "AI VISION PLATFORM",
    title: "WASTESEG AI",
    description: "An intelligent waste classification and segregation guidance system powered by GPT Vision AI. This platform helps users identify recyclable materials instantly using Computer Vision, promoting sustainable habits and efficient resource management across smart cities.",
    tech: ["React", "Express", "MongoDB", "AI"],
    image: "/project-wasteseg.png",
    status1: "Live Platform",
    status2: "Open Source",
    color: "#22d3ee", // Cyan
    liveLink: "https://wastesegai.vercel.app/",
    githubLink: "https://github.com/bhumi-31/WasteSeg-AI",
  },
  {
    number: "02",
    subtitle: "PROPERTY MANAGEMENT",
    title: "STAYSCAPE",
    description: "A comprehensive property booking and travel management platform featuring real-time interactive mapping, secure payment processing, and host dashboards. Built to handle complex relational data securely while providing a buttery smooth user interface.",
    tech: ["Next.js", "Firebase", "Stripe", "Mapbox"],
    image: "/project-stayscape.png",
    status1: "In Development",
    status2: "Private Repo",
    color: "#8b5cf6", // Purple
    liveLink: "",
    githubLink: "https://github.com/bhumi-31/StayScape",
  },
  {
    number: "03",
    subtitle: "SERVICE MARKETPLACE",
    title: "HOUSE PAINTING",
    description: "A modern web portal connecting professional house painting contractors with homeowners. Features an automated quoting system, color visualization tools, and verified reviews to streamline the renovation process from end to end.",
    tech: ["React", "TailwindCSS", "Node.js"],
    image: "/project-painting.png",
    status1: "Deployed",
    status2: "Client Project",
    color: "#ec4899", // Pink
    liveLink: "https://chandanhousepainting.com/",
    githubLink: "https://github.com/bhumi-31/HousePainting-Website",
  },
  {
    number: "04",
    subtitle: "COMMUNITY PLATFORM",
    title: "WOMENTOCode",
    description: "Spearheaded the design and technical architecture for the WomenToCode global community. A high-impact digital hub providing mentorship, educational resources, and a supportive ecosystem for female developers across the globe.",
    tech: ["React", "Custom Styles", "Architecture"],
    image: "/project-womentocode.png", // Assuming user has this or I'll use a placeholder
    status1: "Community Hub",
    status2: "Tech Lead Content",
    color: "#f472b6", // Pink/Leadership color
    liveLink: "https://womentocode.me/",
    githubLink: "",
  },
];

const ProjectsSection = () => {
  const [active, setActive] = useState(0);

  const nextProject = () => setActive((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  const prevProject = () => setActive((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  const current = projects[active];

  return (
    <section id="projects" className="hero-bg relative py-20 md:py-32 px-4 md:px-8 min-h-screen flex items-center">
      <div className="max-w-[90rem] mx-auto w-full flex flex-col pt-12">
        
        {/* === TOP HEADER === */}
        <div className="flex justify-between items-end mb-8 md:mb-12 gap-6 border-b border-white/10 pb-6 shrink-0">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-[0.1em] uppercase">
            SELECTED <span className="gradient-text">WORKS</span>
          </h2>
          
          {/* Arrow Navigation */}
          <div className="hidden md:flex gap-4">
            <button 
              onClick={prevProject}
              className="w-12 h-12 flex items-center justify-center rounded-xl border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all text-white hover:scale-105"
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              onClick={nextProject}
              className="w-12 h-12 flex items-center justify-center rounded-xl border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all text-white hover:scale-105"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* === MAIN SHOWCASE PANEL === */}
        {/* Wider, sleek glassmorphism panel instead of solid black */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl"
             style={{
               background: "linear-gradient(135deg, rgba(16, 29, 50, 0.7), rgba(5, 11, 20, 0.9))",
               border: "1px solid rgba(255,255,255,0.05)",
               backdropFilter: "blur(20px)"
             }}>
          
          {/* Ambient Glow tied to Project Color */}
          <motion.div
            className="absolute top-0 right-0 w-[500px] h-[500px] blur-[150px] pointer-events-none opacity-20"
            animate={{ background: current.color }}
            transition={{ duration: 1 }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full z-10 p-6 md:p-12 lg:p-20 flex flex-col md:flex-row gap-10 lg:gap-24"
            >
              {/* Massive Number Watermark */}
              <div 
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[200px] md:text-[300px] lg:text-[400px] font-black pointer-events-none select-none opacity-5 tracking-tighter"
                style={{ color: current.color, right: "2%" }}
              >
                {current.number}
              </div>

              {/* Left Column: Image Area */}
              <div className="w-full md:w-1/2 flex-shrink-0 relative z-20">
                <div 
                  className="w-full aspect-[4/5] sm:aspect-square flex items-center justify-center rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0.5))"
                  }}
                >
                  <img 
                    src={current.image} 
                    alt={current.title}
                    className="w-full h-full object-cover object-top grayscale-[30%] hover:grayscale-0 transition-all duration-700 hover:scale-105" 
                  />
                  {/* Glass overly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Right Column: Content */}
              <div className="w-full md:w-1/2 flex flex-col justify-center relative z-20">
                
                {/* Subtitle / Category Ribbon */}
                <div 
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase mb-6 w-max"
                  style={{ 
                    backgroundColor: `${current.color}15`, 
                    borderColor: `${current.color}30`, 
                    color: current.color 
                  }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: current.color }} />
                  {current.subtitle}
                </div>

                {/* Title */}
                <h3 className="text-4xl md:text-5xl lg:text-7xl font-serif font-black text-white uppercase tracking-tight leading-[1.1] mb-8 drop-shadow-2xl">
                  {current.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base lg:text-lg text-slate-300 font-sans leading-relaxed mb-10 max-w-xl">
                  {current.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mb-10">
                  {current.tech.map(t => (
                    <span 
                      key={t} 
                      className="text-[10px] font-mono tracking-widest text-white/70 uppercase px-3 py-1.5 rounded-lg border border-white/10 bg-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Details / Status Row */}
                <div className="flex flex-wrap items-center gap-6 mb-12 text-xs font-mono tracking-wider text-slate-400 uppercase">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} style={{ color: current.color }} />
                    <span>{current.status1}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{current.status2}</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-4">
                  {current.liveLink && (
                    <a 
                      href={current.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 font-bold uppercase tracking-widest px-8 md:px-12 py-4 text-xs transition-all duration-300 w-max group rounded-xl"
                      style={{ 
                        backgroundColor: current.color,
                        color: "#0a1628", // Deep navy text for contrast
                        boxShadow: `0 0 30px ${current.color}40`,
                      }}
                    >
                      <span className="group-hover:-translate-y-[1px] transition-transform">Live Demo</span>
                      <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}

                  {current.githubLink && (
                    <a 
                      href={current.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 font-bold uppercase tracking-widest px-8 md:px-12 py-4 text-xs transition-all duration-300 w-max group rounded-xl"
                      style={{ 
                        backgroundColor: "transparent",
                        border: `1px solid ${current.color}`,
                        color: current.color,
                        boxShadow: `0 0 10px ${current.color}20`,
                      }}
                    >
                      <span className="group-hover:-translate-y-[1px] transition-transform">GitHub</span>
                      <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* === BOTTOM PAGINATION TABS === */}
        <div className="flex flex-wrap gap-4 mt-8 md:mt-12 justify-center md:justify-center shrink-0">
          {projects.map((project, idx) => {
            const isActive = active === idx;
            return (
              <button
                key={project.number}
                onClick={() => setActive(idx)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 w-24 h-24 cursor-pointer relative overflow-hidden`}
                style={{
                  backgroundColor: isActive ? project.color : 'rgba(255,255,255,0.03)',
                  borderColor: isActive ? 'transparent' : 'rgba(255,255,255,0.1)',
                  transform: isActive ? 'translateY(-8px)' : 'translateY(0)',
                  boxShadow: isActive ? `0 10px 30px ${project.color}40` : 'none',
                }}
              >
                {/* Background glow on active */}
                {isActive && (
                   <div className="absolute inset-0 bg-white/20" />
                )}
                <span className={`text-2xl font-black relative z-10 ${isActive ? 'text-[#0a1628]' : 'text-white/40'}`}>
                  {project.number}
                </span>
                <span className={`text-[10px] font-mono tracking-widest uppercase mt-2 relative z-10 ${isActive ? 'text-[#0a1628]/80' : 'text-white/30'}`}>
                  PROJ
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
