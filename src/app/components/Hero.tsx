import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const noiseY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const lines = [
    "I build systems,",
    "stories,",
    "and thoughtful solutions."
  ];

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Layer 1: Deep background with parallax */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-[#0E0F13] via-[#14161C] to-[#0E0F13]"
        style={{ scale, opacity: 0.9 }}
      />

      {/* Layer 2: Animated gradient */}
      <motion.div 
        className="absolute inset-0"
        style={{ y }}
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(74, 111, 165, 0.08) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(79, 138, 139, 0.08) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(74, 111, 165, 0.08) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Layer 3: Noise texture */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          y: noiseY,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
      />

      {/* Content - Layer 4 */}
      <motion.div 
        className="relative z-10 max-w-5xl w-full"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6 text-[#9A9CA3] tracking-wide"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Rizky Saputra Ramadhan
        </motion.div>

        <div className="space-y-3">
          {lines.map((line, index) => (
            <div key={index} className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 1.4,
                  delay: 0.5 + index * 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-5xl md:text-7xl lg:text-8xl text-[#E6E6E6] leading-[1.1]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {line}
              </motion.h1>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 text-lg text-[#9A9CA3] max-w-2xl leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Software Engineer, Web Developer, Writer - crafting experiences at the intersection of code and creativity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <motion.a
            href="#about"
            whileHover={{ x: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 text-[#E6E6E6] border-b border-[#4A6FA5] hover:border-[#E6E6E6] transition-colors duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            About me
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator with breath animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: [0, 0.6, 0],
          y: [0, 12, 0]
        }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity,
          delay: 2.5,
          ease: "easeInOut"
        }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <ChevronDown className="w-6 h-6 text-[#6F727A]" />
      </motion.div>
    </section>
  );
}
