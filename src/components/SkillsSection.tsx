import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";

const skills = [
  { name: "React", symbol: "⚛", color: "#61DAFB" },
  { name: "Node.js", symbol: "⬡", color: "#68A063" },
  { name: "MongoDB", symbol: "🍃", color: "#4DB33D" },
  { name: "JavaScript", symbol: "JS", color: "#F7DF1E" },
  { name: "C++", symbol: "C++", color: "#00599C" }, // Replaced TypeScript
  { name: "Python", symbol: "🐍", color: "#3776AB" },
  { name: "Express", symbol: "Ex", color: "#22d3ee" },
  { name: "Docker", symbol: "🐳", color: "#2496ED" },
  { name: "AWS", symbol: "☁", color: "#FF9900" },
  { name: "Git", symbol: "⑂", color: "#F05032" },
  { name: "MySQL", symbol: "⛁", color: "#4479A1" },
  { name: "Tailwind", symbol: "≋", color: "#38BDF8" },
  { name: "Postman", symbol: "P", color: "#FF6C37" }, // Replaced Next.js
  { name: "CSS3", symbol: "◈", color: "#1572B6" },
  { name: "HTML5", symbol: "◇", color: "#E34F26" },
  { name: "Java", symbol: "☕", color: "#ED8B00" },
];

// Pre-defined scattered constellation coordinates mapped over 0-100%
const scatterPositions = [
  { top: "12%", left: "20%" }, // 0
  { top: "8%", left: "50%" },  // 1
  { top: "15%", left: "80%" }, // 2
  { top: "35%", left: "10%" }, // 3
  { top: "30%", left: "85%" }, // 4
  { top: "50%", left: "5%" },  // 5
  { top: "50%", left: "90%" }, // 6
  { top: "70%", left: "12%" }, // 7
  { top: "68%", left: "82%" }, // 8
  { top: "85%", left: "25%" }, // 9
  { top: "90%", left: "50%" }, // 10
  { top: "82%", left: "75%" }, // 11
  { top: "25%", left: "35%" }, // 12
  { top: "22%", left: "68%" }, // 13
  { top: "78%", left: "40%" }, // 14
  { top: "72%", left: "62%" }, // 15
];

// Connecting network lines mapping indices
const lines = [
  [0, 1], [1, 2], [0, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 8],
  [7, 9], [8, 11], [9, 10], [10, 11], [1, 12], [2, 13], [12, 13],
  [9, 14], [11, 15], [14, 15]
];

const NODE_SIZE = 85;

const SkillsSection = () => {
  const [active, setActive] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="hero-bg relative py-20 md:py-32 px-4 md:px-8 overflow-hidden min-h-screen flex items-center"
    >
      <div className="max-w-6xl w-full mx-auto relative z-10">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
            Technical <span className="gradient-text">Arsenal</span>
          </h2>
          <motion.div
            className="w-16 h-px mx-auto bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="mt-6 text-sm tracking-[0.2em] font-mono text-slate-400 capitalize">
            Explore the ecosystem. Drag the nodes.
          </p>
        </motion.div>

        {/* ════ DRAGGABLE CONSTELLATION CONTAINER ════ */}
        <div 
          ref={containerRef}
          className="relative w-full h-[600px] md:h-[800px] bg-transparent border border-white/5 rounded-[40px] overflow-hidden"
          style={{
             boxShadow: "inset 0 0 100px rgba(0,0,0,0.5), 0 20px 50px rgba(0,0,0,0.3)",
             background: "radial-gradient(circle at center, rgba(34,211,238,0.03) 0%, transparent 60%)"
          }}
        >
          
          {/* Background SVG Network Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            {lines.map((line, idx) => (
              <line
                key={idx}
                x1={scatterPositions[line[0]].left}
                y1={scatterPositions[line[0]].top}
                x2={scatterPositions[line[1]].left}
                y2={scatterPositions[line[1]].top}
                stroke="rgba(34, 211, 238, 0.3)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}
          </svg>

          {/* Central Active Data Display */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
             <div className="w-[300px] h-[300px] bg-[#0a1628] rounded-full flex items-center justify-center border border-white/5 shadow-[inset_0_0_50px_rgba(0,0,0,1)] relative overflow-hidden">
                {/* Inner glowing core */}
                <AnimatePresence mode="wait">
                  {active !== null ? (
                    <motion.div
                      key={skills[active].name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center justify-center relative z-10 w-full h-full"
                    >
                      {/* Aura pulse mapping to active color */}
                      <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 0.2 }}
                        className="absolute inset-0 rounded-full blur-[40px]"
                        style={{ background: skills[active].color }}
                      />
                      
                      <div className="text-7xl mb-4 relative z-10" style={{ color: skills[active].color, filter: `drop-shadow(0 0 20px ${skills[active].color}80)` }}>
                        {skills[active].symbol}
                      </div>
                      <div className="text-2xl font-serif font-bold tracking-widest relative z-10 text-white">
                        {skills[active].name}
                      </div>

                      {/* Radar sweeping lines effect (CSS pure) */}
                      <div className="absolute inset-0 border-[1px] border-dashed rounded-full animate-spin-slow opacity-30" style={{ borderColor: skills[active].color }} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center text-slate-500/50"
                    >
                      <div className="w-16 h-16 rounded-full border border-slate-600/30 flex items-center justify-center mb-4">
                        <div className="w-2 h-2 rounded-full bg-cyan-500/50 animate-ping" />
                      </div>
                      <p className="font-mono text-xs tracking-[0.3em] uppercase">Hover Node</p>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
          </div>

          {/* Render Draggable Nodes */}
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              drag
              dragConstraints={containerRef}
              dragElastic={0.2}
              dragMomentum={true}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              // Ambient floating animation for each node
              animate={{ 
                y: [0, -10 + Math.random() * -10, 0],
                x: [0, 5 - Math.random() * 10, 0]
              }}
              transition={{ 
                duration: 4 + Math.random() * 2, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: Math.random() * 2
              }}
              className="absolute group z-20"
              style={{
                top: scatterPositions[index]?.top || "50%",
                left: scatterPositions[index]?.left || "50%",
                x: "-50%", y: "-50%",
                cursor: "grab",
              }}
            >
              <div
                className="flex flex-col items-center justify-center rounded-2xl relative overflow-hidden backdrop-blur-md"
                style={{
                  width: NODE_SIZE,
                  height: NODE_SIZE,
                  backgroundColor: active === index ? `${skill.color}20` : "rgba(16, 29, 50, 0.7)",
                  border: active === index ? `1px solid ${skill.color}80` : "1px solid rgba(255, 255, 255, 0.1)",
                  boxShadow: active === index ? `0 0 30px ${skill.color}40, 0 10px 20px rgba(0,0,0,0.5)` : "0 4px 15px rgba(0,0,0,0.3)",
                  transform: active === index ? "scale(1.1)" : "scale(1)",
                  transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              >
                {/* Node Glow behind */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity blur-xl rounded-full" 
                  style={{ background: skill.color }} 
                />

                <span
                  className="text-3xl leading-none relative z-10"
                  style={{
                    color: active === index || active === null ? skill.color : "rgba(148, 163, 184, 0.2)",
                    filter: active === index ? `drop-shadow(0 0 8px ${skill.color})` : "none",
                    transition: "color 0.3s",
                  }}
                >
                  {skill.symbol}
                </span>
                <span
                  className="text-[9px] font-mono font-bold mt-2 tracking-wider uppercase relative z-10"
                  style={{
                    color: active === index || active === null ? "rgba(255,255,255,0.8)" : "rgba(148, 163, 184, 0.2)",
                    transition: "color 0.3s",
                  }}
                >
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
          
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
