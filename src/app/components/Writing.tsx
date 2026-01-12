import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function Writing() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['40px', '-40px']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="writing" ref={ref} className="relative min-h-screen flex items-center px-6 py-32 bg-[#0E0F13] overflow-hidden scroll-mt-28">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A6FA5]/30 to-transparent" />
      </motion.div>

      <motion.div 
        className="max-w-5xl mx-auto w-full relative z-10"
        style={{ scale, opacity }}
      >
        <div className="text-center space-y-12">
          {/* Animated quote marks */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-9xl text-[#4A6FA5] leading-none select-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            "
          </motion.div>

          <div className="overflow-hidden -mt-16">
            <motion.blockquote 
              initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl text-[#E6E6E6] leading-tight italic"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Good work doesn't shout.
              <br />
              It stays.
            </motion.blockquote>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-9xl text-[#4A6FA5] leading-none select-none rotate-180"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            "
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pt-8 border-t border-[#2A2D35] max-w-2xl mx-auto"
          >
            <div className="overflow-hidden">
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg text-[#9A9CA3] leading-relaxed mb-8"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                I write about the intersections of technology, design, and the human experience. 
                Essays on craft, process, and the quiet moments that shape our work.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.a 
                href="#"
                whileHover={{ x: 8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 text-[#E6E6E6] border-b border-[#4A6FA5] hover:border-[#E6E6E6] transition-colors duration-300"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Read my writing
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
