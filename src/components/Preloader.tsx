import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock the screen for 2.6 seconds total. 
    // Text reads for 2s, then exit triggers. Curtains take 1s to open.
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    
    // Prevent scrolling while preloader is active
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        document.body.style.overflow = '';
      }, 3500); // Re-enable scroll after curtains fully open
    }

    return () => {
      clearTimeout(timer);
      if (typeof window !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div 
          key="preloader"
          // We don't animate the wrapper out, we let it wait for the children.
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
        >
          {/* ── Left Curtain ── */}
          <motion.div
            initial={{ x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} 
            className="absolute top-0 left-0 w-1/2 h-full bg-[#050b14] z-10"
            // Adding right border to hide any 1px gaps
            style={{ borderRight: "1px solid #050b14" }}
          />

          {/* ── Right Curtain ── */}
          <motion.div
            initial={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} 
            className="absolute top-0 right-0 w-1/2 h-full bg-[#050b14] z-10"
            style={{ borderLeft: "1px solid #050b14" }}
          />

          {/* ── Central Slit / Laser Reveal ── */}
          {/* The line of light shoots up, gets thick, then fades before the split */}
          <motion.div
             initial={{ opacity: 0, scaleY: 0 }}
             animate={{ opacity: [0, 1, 0], scaleY: [0, 1, 1] }}
             transition={{ duration: 2.2, times: [0, 0.5, 1], ease: "easeInOut" }}
             className="absolute top-0 bottom-0 w-[1px] md:w-[2px] bg-cyan-400 z-20 shadow-[0_0_30px_#22d3ee,0_0_10px_#22d3ee]"
          />

          {/* ── Loading Text ── */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(15px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-30 flex flex-col items-center"
          >
            <h1 className="text-3xl md:text-5xl font-serif font-black text-white tracking-[0.3em] uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Bhumika Narula
            </h1>
            <div className="flex items-center gap-4 mt-6 opacity-70">
               <motion.div 
                 initial={{ width: 0 }} animate={{ width: 40 }} transition={{ delay: 0.5, duration: 1 }}
                 className="h-[1px] bg-cyan-500 shadow-[0_0_10px_#22d3ee]" 
               />
               <motion.p 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}
                 className="text-[10px] sm:text-xs font-mono tracking-widest uppercase text-cyan-400"
               >
                 Loading Canvas
               </motion.p>
               <motion.div 
                 initial={{ width: 0 }} animate={{ width: 40 }} transition={{ delay: 0.5, duration: 1 }}
                 className="h-[1px] bg-purple-500 shadow-[0_0_10px_#a855f7]" 
               />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
