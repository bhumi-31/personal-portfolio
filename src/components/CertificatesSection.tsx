import { motion, useAnimationControls } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Trophy, ExternalLink } from "lucide-react";

// Updated certificates data
const certificates = [
  {
    id: 1,
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Sep 2025",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", 
    color: "#ff6c37", // Postman Orange
    link: "https://drive.google.com/file/d/1AXB_Kjt0gSLPaQ9-2ZYwK_toX8DMKIsu/view?usp=sharing"
  },
  {
    id: 2,
    title: "GirlScript Summer of Code Contributor",
    issuer: "GirlScript Foundation",
    date: "Oct 2025",
    image: "https://images.unsplash.com/photo-1558021211-6d1403321394?q=80&w=800&auto=format&fit=crop", 
    color: "#eab308", // Yellow
    link: "https://drive.google.com/file/d/1_PGQXgX_SDisuiG1YSeYlQme0-UpnKgX/view?usp=sharing"
  },
  {
    id: 3,
    title: "NPTEL Online Certification: Social Networks",
    issuer: "IIT Madras",
    date: "Jan-Apr 2025",
    image: "/nptel-cert.png", 
    color: "#e11d48", // Crimson Red
    link: "https://drive.google.com/file/d/1_HJApF2SgvzErMa4IlZcGLMjpJkEZnYI/view?usp=sharing"
  },
  {
    id: 4,
    title: "Master Generative AI & Generative AI tools",
    issuer: "Infosys Springboard",
    date: "Aug 27, 2025",
    image: "/infosys-cert-ai.png", 
    color: "#10b981", // Emerald green
  },
  {
    id: 5,
    title: "Theory of Computation & Finite Automata",
    issuer: "Infosys Springboard",
    date: "Aug 2025",
    image: "/infosys-cert-theory.png", 
    color: "#3b82f6", // Blue
  },
  {
    id: 6,
    title: "No-Code Generative AI Apps Builder",
    issuer: "Infosys Springboard",
    date: "Aug 2025",
    image: "/infosys-cert-ai.png", 
    color: "#a855f7", // Purple
  },
];

const ScrollingColumn = ({ items, speed = 20, reverse = false }: { items: typeof certificates, speed?: number, reverse?: boolean }) => {
  const [columnHeight, setColumnHeight] = useState(0);
  const columnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (columnRef.current) {
      setColumnHeight(columnRef.current.scrollHeight / 2);
    }
  }, [items]);

  return (
    <div className="relative overflow-hidden h-[600px] md:h-[800px] w-full">
      <motion.div
        ref={columnRef}
        animate={{ 
          y: reverse ? [0, columnHeight] : [0, -columnHeight] 
        }}
        transition={{ 
          duration: speed, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex flex-col gap-6"
        style={{ y: reverse ? -columnHeight : 0 }}
      >
        {[...items, ...items].map((cert, idx) => (
          <div
            key={`${cert.id}-${idx}`}
            className="w-full group perspective-1000 shrink-0"
          >
            <motion.div
              className="relative rounded-2xl p-4 md:p-6 bg-[#0a1628] border border-white/10 overflow-hidden"
              whileHover={{ scale: 1.02, borderColor: "rgba(34, 211, 238, 0.3)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Brand color glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at center, ${cert.color}, transparent 70%)` }}
              />

              {/* Certificate Image */}
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 relative border border-[#101d32] bg-[#050b14]">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale-[50%] group-hover:grayscale-0"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-sm md:text-base font-serif font-bold text-white leading-tight">
                    {cert.title}
                  </h3>
                  <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded-full border bg-opacity-20 shrink-0"
                        style={{ backgroundColor: `${cert.color}20`, borderColor: `${cert.color}40`, color: cert.color }}>
                    {cert.date}
                  </span>
                </div>
                <p className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                  {cert.issuer}
                </p>
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="mt-2 flex w-max items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest text-cyan-400 hover:text-white transition-colors underline-offset-4 hover:underline">
                    Credentials <ExternalLink size={10} />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const CertificatesSection = () => {
  // Split certificates for two columns
  const leftCol = certificates.slice(0, 3);
  const rightCol = certificates.slice(3, 6);

  return (
    <section
      id="certificates"
      className="relative py-24 md:py-32 overflow-hidden bg-[#050b14]" 
    >
      {/* ── Background Elements ── */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-[0.8fr,1.2fr] gap-16 items-center">
          
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <Trophy size={18} className="text-cyan-400" />
              <span className="text-xs font-mono tracking-[0.3em] text-cyan-400/80 uppercase">
                Expertise Walls
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-black text-white leading-tight">
              A Gallery of <br />
              <span className="gradient-text">Excellence</span>
            </h2>
            <p className="text-base text-slate-400 max-w-md leading-relaxed">
              Every milestone represents a commitment to mastering the craft. Here is a live, scrolling wall of my verified industry credentials.
            </p>
            
            {/* Legend/Stat */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-2xl font-black text-white font-mono">10+</p>
                <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Certifications</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-2xl font-black text-white font-mono">2025</p>
                <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Core Year</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Vertical Scrolling Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* Top/Bottom Fade Gradients */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#050b14] to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050b14] to-transparent z-20 pointer-events-none" />
            
            <div className="flex flex-col gap-6">
              <ScrollingColumn items={leftCol} speed={25} />
            </div>
            <div className="flex flex-col gap-6 mt-12 md:mt-0">
              <ScrollingColumn items={rightCol} speed={30} reverse={true} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
