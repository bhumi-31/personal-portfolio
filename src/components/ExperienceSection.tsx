import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Briefcase, Globe, Code2, Building2, ShoppingBag } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const techStack = ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "AWS EC2", "Express.js", "Docker"];

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="hero-bg relative py-24 md:py-40 px-4 md:px-8 overflow-hidden"
    >
      {/* ── Background Orbs for Depth ── */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* ── Subtle background grid ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* ── Section heading — Editorial Style ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-24"
        >
          <p className="text-xs font-mono tracking-[0.4em] text-cyan-400 mb-4 uppercase">Professional Journal</p>
          <h2 className="text-4xl md:text-6xl font-serif font-black mb-6 text-white tracking-tight">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        </motion.div>

        {/* ── Premium Split Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative rounded-[2.5rem] p-[1px] overflow-hidden group shadow-2xl"
        >
          {/* Animated Glow Border */}
          <div
            className="absolute inset-0 rounded-[2.5rem]"
            style={{
              background: "conic-gradient(from var(--border-angle, 0deg), transparent 30%, #22d3ee30, #8b5cf630, #22d3ee30, transparent 70%)",
              animation: "borderSpin 6s linear infinite",
            }}
          />

          {/* Main Container */}
          <div className="relative rounded-[2.5rem] bg-[#0a1628]/95 backdrop-blur-xl overflow-hidden border border-white/5">
            <div className="grid lg:grid-cols-[1.2fr,0.8fr] gap-0">
              
              {/* Left Side: Content */}
              <div className="p-10 md:p-16 lg:p-20 relative border-r border-white/5">
                {/* Section Indicator */}
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 text-cyan-400 shadow-inner">
                    <Briefcase size={22} />
                  </div>
                  <div className="h-px w-10 bg-white/10" />
                  <span className="text-xs font-mono font-bold tracking-[0.2em] text-cyan-400/80 uppercase">
                    Oct 2025 — Dec 2025
                  </span>
                </div>

                {/* Main Heading */}
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-white mb-8 leading-[1.1]"
                >
                  Freelance <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-500">
                    Technical Lead
                  </span>
                </motion.h3>

                {/* Body Text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 }}
                  className="prose prose-invert max-w-xl mb-12"
                >
                  <p className="text-slate-400 text-base md:text-lg leading-relaxed font-light">
                    Spearheaded the design and technical architecture for the <strong className="text-pink-400">WomenToCode</strong> global community platform. 
                    Orchestrated complex engineering workflows, mentored contributors, and built a high-performance ecosystem for female developers across the globe.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                     {[
                       { icon: <Globe size={16} />, text: "International Market Delivery" },
                       { icon: <Building2 size={16} />, text: "Cloud-Native Infrastructure" },
                       { icon: <Code2 size={16} />, text: "Micro-service Design" },
                       { icon: <ShoppingBag size={16} />, text: "Conversion Optimization" }
                     ].map((item, idx) => (
                       <div key={idx} className="flex items-center gap-3 text-xs font-mono tracking-widest text-slate-500 uppercase">
                         <span className="text-cyan-500/60 p-1.5 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                           {item.icon}
                         </span>
                         {item.text}
                       </div>
                     ))}
                  </div>
                </motion.div>

                {/* Tech Pills with Floating animation */}
                <div className="flex flex-wrap gap-3">
                  {techStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.8 + i * 0.05 }}
                      whileHover={{ y: -5, borderColor: "rgba(34,211,238,0.4)", backgroundColor: "rgba(34,211,238,0.08)" }}
                      className="px-5 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-xl bg-white/5 border border-white/10 text-slate-300 transition-all cursor-pointer shadow-lg"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Right Side: Visual Showcase */}
              <div className="relative overflow-hidden flex items-center justify-center p-12 lg:p-20 bg-[#0d1625]/30">
                {/* Background Texture for Visual Column */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.1),_transparent_70%)]" />
                
                {/* Floating Mockup */}
                <motion.div
                  initial={{ opacity: 0, rotateY: -20, rotateX: 10, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, rotateY: -10, rotateX: 5, scale: 1 } : {}}
                  transition={{ duration: 1.2, delay: 0.5 }}
                  whileHover={{ rotateY: 0, rotateX: 0, scale: 1.05 }}
                  className="relative z-20 w-full group overflow-hidden rounded-3xl border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.6)] cursor-none"
                >
                  <img 
                    src="/project-painting.png" 
                    alt="House Painting Visualization" 
                    className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Action Overlay */}
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none">
                     Explore Case Study
                  </div>
                </motion.div>

                {/* Decorative Geometric Elements */}
                <motion.div 
                   animate={{ y: [0, -20, 0] }} 
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute top-20 right-10 w-24 h-24 border border-cyan-500/10 rounded-full blur-sm" 
                />
                <motion.div 
                   animate={{ y: [0, 30, 0], x: [0, 20, 0] }} 
                   transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                   className="absolute bottom-20 left-10 w-32 h-32 border border-purple-500/10 rounded-full blur-md" 
                />
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @property --border-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes borderSpin {
          to { --border-angle: 360deg; }
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;
