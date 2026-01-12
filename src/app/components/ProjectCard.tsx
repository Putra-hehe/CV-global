import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  index: number;
}

export function ProjectCard({ title, description, tags, index }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ 
        duration: 1.2, 
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-[#14161C] rounded-lg p-8 border border-[#2A2D35] transition-all duration-700 cursor-pointer overflow-hidden perspective-1000"
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Animated gradient background */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(74, 111, 165, 0.15), transparent 70%)',
        }}
      />

      {/* Card content with 3D effect */}
      <motion.div
        className="relative z-10"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="overflow-hidden mb-4">
          <motion.h3 
            className="text-3xl text-[#E6E6E6]"
            style={{ fontFamily: 'var(--font-heading)' }}
            initial={{ y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.h3>
        </div>

        <motion.p 
          className="text-[#9A9CA3] mb-6 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {description}
        </motion.p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15 + idx * 0.05,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="px-3 py-1 text-sm text-[#9A9CA3] bg-[#1A1C24] rounded-full border border-[#2A2D35]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Animated accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#4A6FA5] via-[#4F8A8B] to-transparent origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 1.2, 
          delay: index * 0.15 + 0.3,
          ease: [0.22, 1, 0.36, 1]
        }}
      />

      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          boxShadow: '0 0 40px rgba(74, 111, 165, 0.1)',
        }}
      />
    </motion.div>
  );
}
