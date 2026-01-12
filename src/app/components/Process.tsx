import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const steps = [
  {
    number: "01",
    title: "Listen & Understand",
    description: "Every project begins with deep listening. Understanding not just what needs to be built, but why it matters."
  },
  {
    number: "02",
    title: "Design the System",
    description: "Architecting solutions that are elegant, scalable, and maintainable. Structure informs everything."
  },
  {
    number: "03",
    title: "Craft with Care",
    description: "Building with attention to detail. Every interaction, every transition, every line of code is intentional."
  },
  {
    number: "04",
    title: "Refine & Polish",
    description: "The difference between good and great is in the refinement. Testing, iterating, perfecting."
  }
];

export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['60px', '-60px']);

  return (
    <section id="process" ref={ref} className="relative min-h-screen px-6 py-32 bg-[#14161C] overflow-hidden scroll-mt-28">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#4F8A8B]/20 via-transparent to-[#4A6FA5]/20" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="overflow-hidden mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 80, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl text-[#E6E6E6] leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            How I Work
          </motion.h2>
        </div>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Animated connecting line */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ 
                    duration: 1.6, 
                    delay: 0.6 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="absolute left-12 top-20 w-[2px] h-full bg-gradient-to-b from-[#4A6FA5]/40 via-[#4A6FA5]/20 to-transparent origin-top"
                />
              )}

              <motion.div 
                initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ 
                  duration: 1.2, 
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="flex gap-12 items-start group"
              >
                <motion.div 
                  className="text-6xl text-[#4A6FA5]/30 mt-2 relative"
                  style={{ fontFamily: 'var(--font-heading)' }}
                  whileInView={{ scale: [1, 1.1, 1] }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 1.2, 
                    delay: index * 0.15 + 0.3,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  {step.number}
                  
                  {/* Glow effect on number */}
                  <motion.div
                    className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{
                      background: 'radial-gradient(circle, rgba(74, 111, 165, 0.3), transparent 70%)',
                    }}
                  />
                </motion.div>
                
                <div className="flex-1 pt-4">
                  <div className="overflow-hidden">
                    <motion.h3 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ 
                        duration: 1, 
                        delay: index * 0.15 + 0.2,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="text-3xl text-[#E6E6E6] mb-4"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {step.title}
                    </motion.h3>
                  </div>
                  
                  <div className="overflow-hidden">
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ 
                        duration: 1, 
                        delay: index * 0.15 + 0.35,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="text-lg text-[#9A9CA3] leading-relaxed max-w-2xl"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {step.description}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
