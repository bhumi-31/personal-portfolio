import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center hero-bg relative overflow-hidden pt-20"
    >
      {/* ════ Z-INDEX 0: IMMERSIVE COSMIC AURA ════ */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-[100px]" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-cyan-400/30 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-purple-500/30 rounded-full blur-[130px]"
          />
        </motion.div>
      </div>

      {/* ════ Z-INDEX 10: MASSIVE BACKGROUND TYPOGRAPHY ════ */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-serif font-black text-center text-transparent bg-clip-text uppercase tracking-tighter leading-[0.85] select-none"
          style={{
            fontSize: "clamp(8rem, 18vw, 25rem)",
            backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.1) 100%)",
            filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))",
          }}
        >
          BHUMIKA<br />NARULA
        </motion.h1>
      </div>

      {/* ════ Z-INDEX 20: FOREGROUND PORTRAIT ════ */}
      <div className="relative z-20 flex flex-col items-center justify-end w-full h-full pb-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="relative flex items-end justify-center pointer-events-none"
          style={{ height: "65vh" }}
        >
          {/* Portrait Image Holder */}
          <img
            src="/bhumika-photo.jpg"
            alt="Bhumika Narula Portrait"
            className="h-full w-auto object-cover object-bottom rounded-[2rem]"
            style={{
              // Fade the bottom out smoothly into the deep background
              maskImage: "linear-gradient(to top, transparent 0%, black 15%, black 100%)",
              WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 15%, black 100%)",
              filter: "drop-shadow(0 -10px 40px rgba(34,211,238,0.25)) drop-shadow(0 0 80px rgba(139,92,246,0.15))",
            }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML =
                  '<div class="h-full w-full aspect-[3/4] flex items-center justify-center rounded-3xl" style="background: linear-gradient(to bottom, rgba(255,255,255,0.1), transparent); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1);"><span class="text-5xl font-serif text-white/50">Replace with transparent PNG</span></div>';
              }
            }}
          />
        </motion.div>
      </div>

      {/* ════ Z-INDEX 30: ACTION BUTTONS & TAGLINE ════ */}
      <div className="absolute bottom-10 md:bottom-16 left-0 right-0 z-30 flex flex-col items-center justify-center px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col items-center"
        >
          {/* Tagline */}
          <p
            className="text-xs md:text-sm tracking-[0.4em] uppercase font-mono mb-8 text-center"
            style={{ color: "rgba(203, 213, 225, 0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}
          >
            Developer. Innovator. Creator.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 md:gap-6">
            <a
              href="#contact"
              className="group relative px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 overflow-hidden"
              style={{
                backgroundColor: "rgba(16, 29, 50, 0.8)",
                border: "1px solid rgba(34, 211, 238, 0.5)",
                color: "#22d3ee",
                boxShadow: "0 0 20px rgba(34, 211, 238, 0.15)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Get in Touch
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>

            <a
              href="/BHUMIKACV.pdf"
              target="_blank"
              download="Bhumika_Narula_CV.pdf"
              className="group relative px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 overflow-hidden"
              style={{
                backgroundColor: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "rgba(255, 255, 255, 0.9)",
              }}
              onMouseEnter={(e) => {
                 e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
                 e.currentTarget.style.boxShadow = "0 0 20px rgba(139, 92, 246, 0.15)";
              }}
              onMouseLeave={(e) => {
                 e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                 e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Download CV
                <Download size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default HeroSection;
