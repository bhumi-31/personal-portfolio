import { motion, useMotionValue, useTransform } from "framer-motion";
import { Send, Mail, Github, Linkedin, MessageSquareCode } from "lucide-react";
import { useState, ReactNode } from "react";

/* ───────────────────────────────────────────
   3D Tilt Component
   ─────────────────────────────────────────── */
const TiltCard = ({
  children,
  className = "",
  glowColor = "rgba(34, 211, 238, 0.4)",
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Maps mouse position to rotation angle
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPos = e.clientX - rect.left - rect.width / 2;
    const yPos = e.clientY - rect.top - rect.height / 2;
    x.set(xPos);
    y.set(yPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full h-full relative group"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {/* Hover Glow Behind */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
          style={{ background: glowColor, transform: "translateZ(-20px)" }}
        />
        <div
          className="w-full h-full rounded-2xl border transition-colors flex flex-col items-center justify-center gap-4 relative"
          style={{
            backgroundColor: "rgba(16, 29, 50, 0.8)",
            borderColor: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(20px)",
            transform: "translateZ(20px)",
          }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};

/* ───────────────────────────────────────────
   Main Component
   ─────────────────────────────────────────── */
const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [isHoveringSubmit, setIsHoveringSubmit] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:bhumikanarula01@gmail.com?subject=Portfolio Contact from ${form.name}&body=${form.message}`;
  };

  return (
    <section id="contact" className="hero-bg relative py-24 md:py-32 px-4 md:px-8 overflow-hidden min-h-screen flex items-center">
      {/* Immersive Floating Ambient Glows */}
      <motion.div
        animate={{ y: [0, -30, 0], scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: "rgba(34, 211, 238, 0.06)" }}
      />
      <motion.div
        animate={{ y: [0, 40, 0], scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none"
        style={{ background: "rgba(139, 92, 246, 0.06)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p
            className="text-sm tracking-[0.2em] uppercase font-mono"
            style={{ color: "rgba(148, 163, 184, 0.5)" }}
          >
            Build something amazing
          </p>
          <div className="w-20 h-px mx-auto mt-6 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* ════ LEFT: Glassmorphism Terminal Form ════ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Form Glow behind */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 blur-[80px] -z-10 rounded-full" />

            <div
              className="rounded-2xl p-8 md:p-10 relative overflow-hidden"
              style={{
                backgroundColor: "rgba(16, 29, 50, 0.65)",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              }}
            >
              {/* Terminal header dots */}
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { id: "name", type: "text", placeholder: "Your Name", value: form.name, icon: "👤" },
                  { id: "email", type: "email", placeholder: "Your Email", value: form.email, icon: "✉️" },
                ].map((field) => (
                  <div key={field.id} className="relative group">
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={field.value}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      onFocus={() => setFocusedInput(field.id)}
                      onBlur={() => setFocusedInput(null)}
                      required
                      className="w-full px-6 py-4 rounded-xl text-white placeholder:text-slate-400/50 focus:outline-none transition-all duration-300 relative z-10 bg-transparent"
                      style={{
                        backgroundColor: focusedInput === field.id ? "rgba(34, 211, 238, 0.03)" : "rgba(0, 0, 0, 0.2)",
                        border: focusedInput === field.id ? "1px solid rgba(34, 211, 238, 0.4)" : "1px solid rgba(255, 255, 255, 0.05)",
                        boxShadow: focusedInput === field.id ? "0 0 20px rgba(34, 211, 238, 0.1)" : "none"
                      }}
                    />
                  </div>
                ))}

                <div className="relative group">
                  <textarea
                    placeholder="Your Message..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocusedInput("message")}
                    onBlur={() => setFocusedInput(null)}
                    required
                    className="w-full px-6 py-4 rounded-xl text-white placeholder:text-slate-400/50 focus:outline-none transition-all duration-300 resize-none relative z-10 bg-transparent"
                    style={{
                      backgroundColor: focusedInput === "message" ? "rgba(34, 211, 238, 0.03)" : "rgba(0, 0, 0, 0.2)",
                      border: focusedInput === "message" ? "1px solid rgba(34, 211, 238, 0.4)" : "1px solid rgba(255, 255, 255, 0.05)",
                      boxShadow: focusedInput === "message" ? "0 0 20px rgba(34, 211, 238, 0.1)" : "none"
                    }}
                  />
                </div>

                <motion.button
                  type="submit"
                  onMouseEnter={() => setIsHoveringSubmit(true)}
                  onMouseLeave={() => setIsHoveringSubmit(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full relative overflow-hidden rounded-xl font-bold tracking-wide uppercase text-sm py-4 mt-4 transition-all"
                  style={{
                    backgroundColor: "rgba(34, 211, 238, 0.1)",
                    color: "#22d3ee",
                    border: "1px solid rgba(34, 211, 238, 0.3)",
                    boxShadow: isHoveringSubmit ? "0 0 30px rgba(34, 211, 238, 0.3)" : "none",
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Send size={18} className={isHoveringSubmit ? "animate-bounce" : ""} /> 
                    {isHoveringSubmit ? "Launch Message" : "Send Message"}
                  </span>
                  
                  {/* Hover shining sweep effect */}
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: isHoveringSubmit ? "100%" : "-100%" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.2), transparent)"
                    }}
                  />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* ════ RIGHT: 3D Floating Badges ════ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col md:grid md:grid-cols-2 gap-6 relative"
          >
            {/* Github (Top Left) */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <a href="https://github.com/bhumi-31" target="_blank" rel="noopener noreferrer">
                <TiltCard className="w-full h-40 md:h-48" glowColor="rgba(255, 255, 255, 0.2)">
                  <motion.div 
                    whileHover={{ rotateY: 180 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Github size={48} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
                  </motion.div>
                  <p className="font-mono text-sm uppercase tracking-widest text-slate-300">GitHub</p>
                </TiltCard>
              </a>
            </motion.div>

            {/* LinkedIn (Middle Right, slightly shifted down on desktop) */}
            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="md:mt-16"
            >
              <a href="https://www.linkedin.com/in/bhumika31/" target="_blank" rel="noopener noreferrer">
                <TiltCard className="w-full h-40 md:h-48" glowColor="rgba(34, 211, 238, 0.3)">
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring" }}
                  >
                    <Linkedin size={48} style={{ color: "#22d3ee" }} className="drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                  </motion.div>
                  <p className="font-mono text-sm uppercase tracking-widest" style={{ color: "#22d3ee" }}>LinkedIn</p>
                </TiltCard>
              </a>
            </motion.div>

            {/* Email / Misc (Bottom Left) */}
            <motion.div 
              animate={{ y: [0, -8, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            >
              <a href="mailto:bhumikanarula01@gmail.com">
                <TiltCard className="w-full h-40 md:h-48" glowColor="rgba(139, 92, 246, 0.3)">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: -10 }}
                    transition={{ type: "spring" }}
                  >
                    <Mail size={48} style={{ color: "#8b5cf6" }} className="drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
                  </motion.div>
                  <p className="font-mono text-sm uppercase tracking-widest" style={{ color: "#8b5cf6" }}>Email</p>
                </TiltCard>
              </a>
            </motion.div>

            {/* Chat (Bottom Right) */}
            <motion.div 
              animate={{ y: [0, 8, 0] }} 
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="md:-mt-8"
            >
              <button onClick={() => setFocusedInput("message")} className="w-full text-left">
                <TiltCard className="w-full h-40 md:h-48" glowColor="rgba(236, 72, 153, 0.3)">
                  <motion.div 
                    animate={{ rotate: [-5, 5, -5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <MessageSquareCode size={48} style={{ color: "#ec4899" }} className="drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]" />
                  </motion.div>
                  <p className="font-mono text-sm uppercase tracking-widest" style={{ color: "#ec4899" }}>Say Hi</p>
                </TiltCard>
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
