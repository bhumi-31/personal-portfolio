import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "200px 0px -50px 0px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax — image floats upward as you scroll past
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -120]);
  const imageOpacity = useTransform(scrollYProgress, [0.6, 0.85], [1, 0]);

  // Text moves up faster as you scroll past
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -160]);
  const textOpacity = useTransform(scrollYProgress, [0.65, 0.9], [1, 0]);

  // Teal dot moves up
  const dotY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -180]);

  // Subtitle & description exit
  const subtitleY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -140]);
  const subtitleOpacity = useTransform(scrollYProgress, [0.6, 0.8], [1, 0]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="hero-bg relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10" ref={contentRef}>
        {/* Main container with border */}
        <div
          className="relative rounded-xl overflow-hidden"
          style={{
            border: "1px solid rgba(100, 130, 180, 0.1)",
            minHeight: "500px",
          }}
        >
          {/* Topo pattern background */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern
                id="about-topo"
                width="200"
                height="200"
                patternUnits="userSpaceOnUse"
              >
                <path d="M 20 100 Q 60 30, 100 100 T 180 100" fill="none" stroke="white" strokeWidth="0.5" />
                <path d="M 20 120 Q 60 50, 100 120 T 180 120" fill="none" stroke="white" strokeWidth="0.5" />
                <path d="M 20 140 Q 60 70, 100 140 T 180 140" fill="none" stroke="white" strokeWidth="0.5" />
                <path d="M 20 80 Q 60 10, 100 80 T 180 80" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#about-topo)" />
            </svg>
          </div>

          <div className="grid md:grid-cols-2 gap-0 items-stretch">
            {/* Left — featured image with scroll-linked parallax */}
            <motion.div
              className="relative p-6 md:p-10"
              style={{ y: imageY, opacity: imageOpacity }}
            >
              <motion.div
                initial={{ opacity: 0, x: -60, scale: 0.9 }}
                animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                className="relative"
              >
                <div
                  className="rounded-lg overflow-hidden relative"
                  style={{
                    border: "3px solid rgba(245, 158, 11, 0.3)",
                    boxShadow: "0 0 40px rgba(245, 158, 11, 0.08), 0 20px 60px rgba(0,0,0,0.4)",
                  }}
                >
                  <img
                    src="/about-art.png"
                    alt="Abstract art"
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Right — text content with staggered reveal + scroll exit */}
            <div className="relative flex flex-col justify-center p-8 md:p-12 md:pl-4">
              {/* Decorative arc */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none hidden md:block">
                <motion.svg
                  width="300"
                  height="300"
                  viewBox="0 0 300 300"
                  fill="none"
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={isInView ? { opacity: 0.15, rotate: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.5 }}
                >
                  <circle cx="150" cy="150" r="140" stroke="rgba(148, 163, 184, 0.5)" strokeWidth="0.5" />
                </motion.svg>
              </div>

              {/* Teal circle dot — exits upward on scroll */}
              <motion.div style={{ y: dotY, opacity: textOpacity }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="mb-8"
                >
                  <div
                    className="w-10 h-10 rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #22d3ee, #0d9488)",
                      boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)",
                    }}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={isInView ? { height: 40 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="w-px bg-gradient-to-b from-primary/40 to-transparent"
                    style={{ marginLeft: "19px" }}
                  />
                </motion.div>
              </motion.div>

              {/* Large text — each line exits upward on scroll */}
              <motion.div className="space-y-1" style={{ y: textY, opacity: textOpacity }}>
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className="text-5xl md:text-6xl lg:text-7xl font-serif font-black mb-4 text-white uppercase tracking-tight leading-[1.1]"
                >
                  ABOUT <span className="text-[#22d3ee]">ME</span>
                </motion.h2>
              </motion.div>

              {/* Subtitle + description — exit upward */}
              <motion.div style={{ y: subtitleY, opacity: subtitleOpacity }}>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mt-2 tracking-[0.4em] text-xs font-mono font-bold uppercase text-slate-400 mb-6"
                >
                  THINK. BUILD. SCALE.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mt-6 text-muted-foreground/70 leading-relaxed max-w-md text-sm"
                >
                  Bhumika Narula is a Computer Science and Engineering student at Lovely Professional University with a strong interest in full-stack development and problem solving. She has experience building scalable web applications using technologies like React.js, Node.js, Express.js, and MongoDB, and has worked with tools such as Docker, AWS EC2, and Postman. Her projects include AI-powered platforms like WasteSeG AI for waste classification and interactive marketplace applications. Bhumika actively practices Data Structures and Algorithms, solving 300+ problems with a LeetCode contest rating of 1652, and enjoys building impactful tech solutions while continuously improving her development skills.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
