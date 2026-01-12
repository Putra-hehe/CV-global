import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div 
      className="hidden md:block fixed left-8 top-0 bottom-0 w-[2px] bg-[#2A2D35] z-40 origin-top"
      style={{ scaleY }}
    >
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-[#4A6FA5] to-[#4F8A8B]"
        style={{ scaleY }}
      />
    </motion.div>
  );
}
