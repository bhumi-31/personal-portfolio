import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { GraduationCap, BookOpen, School, MapPin, Calendar } from "lucide-react";
import { useRef, useState, ReactNode } from "react";

/* ───────────────────────────────────────────
   Spotlight Card Wrapper
   ─────────────────────────────────────────── */
const SpotlightCard = ({
  children,
  className = "",
  style = {},
  glowColor = "rgba(255, 255, 255, 0.1)",
  variants,
  custom,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowColor?: string;
  variants?: any;
  custom?: number;
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      custom={custom}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group relative overflow-hidden rounded-2xl ${className}`}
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
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
        }}
      />
      {children}
    </motion.div>
  );
};

/* ───────────────────────────────────────────
   Data
   ─────────────────────────────────────────── */
const educationJourney = [
  {
    school: "Punjab Children Academy",
    degree: "Matriculation (10th)",
    detail: "Percentage: 89%",
    period: "Mar 2020",
    location: "Punjab, India",
    icon: School,
    color: "#ec4899", // pink
    glow: "rgba(236, 72, 153, 0.15)",
    border: "rgba(236, 72, 153, 0.2)",
    alignment: "mt-0 md:mt-32", // Staggering bottom
  },
  {
    school: "Shri Guru Harkrishan Public School",
    degree: "Intermediate",
    detail: "Percentage: 91%",
    period: "June 2022",
    location: "Punjab, India",
    icon: BookOpen,
    color: "#8b5cf6", // purple
    glow: "rgba(139, 92, 246, 0.15)",
    border: "rgba(139, 92, 246, 0.2)",
    alignment: "mt-0 md:mt-16", // Staggering middle
  },
  {
    school: "Lovely Professional University",
    degree: "B.Tech in Computer Science and Engineering",
    detail: "CGPA: 8.70",
    period: "Aug 2023 – Aug 2027",
    location: "Punjab, India",
    icon: GraduationCap,
    color: "#22d3ee", // cyan
    glow: "rgba(34, 211, 238, 0.15)",
    border: "rgba(34, 211, 238, 0.2)",
    alignment: "mt-0", // Staggering top
  },
];

/* ───────────────────────────────────────────
   Main Component
   ─────────────────────────────────────────── */
const EducationSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Create a scroll-linked animation for the central path
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"]
  });
  
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.2 + i * 0.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  };

  return (
    <section
      ref={sectionRef}
      id="education"
      className="hero-bg relative py-24 md:py-32 px-4 md:px-8 overflow-hidden min-h-screen flex flex-col justify-center"
    >
      {/* Immersive background glows */}
      <motion.div
        animate={{ x: [-20, 20, -20], scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[200px] pointer-events-none"
        style={{ background: "rgba(139, 92, 246, 0.05)" }}
      />
      <motion.div
        animate={{ x: [20, -20, 20], scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[180px] pointer-events-none"
        style={{ background: "rgba(34, 211, 238, 0.04)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-white">
            <span className="gradient-text">Educational Journey</span>
          </h2>
          <p
            className="text-sm tracking-[0.2em] uppercase font-mono"
            style={{ color: "rgba(148, 163, 184, 0.5)" }}
          >
            The path of continuous learning
          </p>
          <div className="w-20 h-px mx-auto mt-6 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        </motion.div>

        <div className="relative">
          {/* Animated Connecting Path (Desktop only for a true roadmap feel) */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 400"
              preserveAspectRatio="none"
              style={{ paddingBottom: "100px", paddingTop: "50px" }}
            >
              {/* Background faint path */}
              <path
                d="M 50 300 C 300 300 300 200 500 200 C 700 200 700 100 950 100"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="4"
                strokeDasharray="8 8"
                vectorEffect="non-scaling-stroke"
              />
              {/* Glowing active path */}
              <motion.path
                d="M 50 300 C 300 300 300 200 500 200 C 700 200 700 100 950 100"
                fill="none"
                stroke="url(#gradient-path)"
                strokeWidth="6"
                style={{ pathLength }}
                vectorEffect="non-scaling-stroke"
                filter="drop-shadow(0 0 10px rgba(34,211,238,0.5))"
              />
              <defs>
                <linearGradient id="gradient-path" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Glowing particle travelling the path on desktop */}
          <motion.div 
            className="absolute hidden md:block w-4 h-4 rounded-full bg-white shadow-[0_0_20px_#fff] z-20 pointer-events-none"
            style={{
              // Simple approximation of moving along the grids
              // We'll rely on framer-motion keyframes to fake the path movement continuously
            }}
            animate={{
              left: ["5%", "50%", "95%"],
              top: ["80%", "50%", "20%"],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Cards Grid Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative z-10 w-full px-4 md:px-0">
            {educationJourney.map((edu, i) => (
              <motion.div
                key={edu.school}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
                className={edu.alignment}
              >
                <SpotlightCard
                  custom={i}
                  variants={cardVariants}
                  glowColor={edu.glow}
                  className="h-full flex flex-col p-6 md:p-8"
                  style={{ border: `1px solid ${edu.border}` }}
                >
                  {/* Decorative faint glow */}
                  <div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] pointer-events-none z-0"
                    style={{ background: edu.color, opacity: 0.15 }}
                  />

                  <div className="relative z-10 flex-1 flex flex-col">
                    {/* Icon Header */}
                    <div className="flex items-center justify-between mb-8">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        transition={{ type: "spring" }}
                        className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg"
                        style={{
                          backgroundColor: `${edu.color}15`,
                          boxShadow: `0 0 20px ${edu.color}20`,
                          border: `1px solid ${edu.border}`,
                        }}
                      >
                        <edu.icon size={28} style={{ color: edu.color }} />
                      </motion.div>
                      <div
                        className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full"
                        style={{
                          backgroundColor: `${edu.color}10`,
                          color: edu.color,
                          border: `1px solid ${edu.border}`,
                        }}
                      >
                        {edu.period}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2 tracking-wide leading-tight">
                      {edu.school}
                    </h3>
                    <p className="text-sm md:text-base mb-6 font-medium" style={{ color: "rgba(203, 213, 225, 0.9)" }}>
                      {edu.degree}
                    </p>

                    <div className="mt-auto space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono" style={{ color: "rgba(148, 163, 184, 0.7)" }}>
                        <MapPin size={14} style={{ color: edu.color }} opacity={0.8} />
                        {edu.location}
                      </div>
                      
                      <div
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-lg w-full transition-colors"
                        style={{
                          backgroundColor: "rgba(0,0,0,0.2)",
                          border: "1px solid rgba(255,255,255,0.05)",
                          color: "rgba(203, 213, 225, 0.8)",
                        }}
                      >
                         <motion.div
                           animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                           transition={{ duration: 2, repeat: Infinity, delay: i }}
                           className="w-1.5 h-1.5 rounded-full"
                           style={{ backgroundColor: edu.color, boxShadow: `0 0 8px ${edu.color}` }}
                         />
                        {edu.detail}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
