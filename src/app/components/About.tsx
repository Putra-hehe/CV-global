import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
// NOTE: `figma:asset/...` imports only work inside Figma Make's environment.
// For local Vite dev, import the actual file from src/assets instead.
import profileImage from '@/assets/1cc0ed05cc99f4b9bdb291feb0c2c8e8ea72e85f.png';

export function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['100px', '-100px']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['150px', '-150px']);

  const paragraphs = [
    "I approach software development like an architect approaches a building - every line of code has purpose, every interaction tells a story.",
    "By day, I engineer web applications that blend technical precision with thoughtful design. By night, I write about the quiet intersections of technology, creativity, and human experience.",
    "I believe the best work doesn't announce itself loudly. It simply stays with you, like a well-composed scene in a film you can't forget."
  ];

  return (
    <section id="about" ref={ref} className="relative min-h-screen flex items-center px-6 py-32 bg-[#14161C] overflow-hidden scroll-mt-28">
      {/* Background layer with parallax */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A6FA5]/20 via-transparent to-[#4F8A8B]/20" />
      </motion.div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="space-y-8"
            style={{ opacity }}
          >
            <div className="overflow-hidden">
              <motion.h2 
                initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl md:text-6xl text-[#E6E6E6] leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Building with intention,
                <br />
                writing with depth.
              </motion.h2>
            </div>

            <div className="space-y-6 text-[#9A9CA3] text-lg leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              {paragraphs.map((text, index) => (
                <div key={index} className="overflow-hidden">
                  <motion.p
                    initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{
                      duration: 1.2,
                      delay: 0.3 + index * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {text}
                  </motion.p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            style={{ y: imageY }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
              whileInView={{ opacity: 0.2, scale: 1, filter: 'blur(40px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-gradient-to-br from-[#4A6FA5] to-[#4F8A8B] rounded-lg -z-10"
            />
            
            <motion.img 
              src={profileImage} 
              alt="Rizky Saputra Ramadhan"
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-lg w-full h-auto shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
