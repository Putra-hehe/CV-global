import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useMemo, useRef, useState } from 'react';

type WorkCategory = 'design' | 'development' | 'hybrid';

type Work = {
  client: string;
  location: string;
  services: string;
  year: string;
  category: WorkCategory;
  description: string;
};

type Filter = 'all' | 'design' | 'development';

const works: Work[] = [
  {
    client: 'Neural Canvas',
    location: 'Remote',
    services: 'Interaction & Development',
    year: '2025',
    category: 'development',
    description:
      'A generative art platform where algorithms meet human creativity. Built with React, WebGL, and machine learning.',
  },
  {
    client: 'Whisper Notes',
    location: 'Jakarta, Indonesia',
    services: 'Design & Development',
    year: '2024',
    category: 'hybrid',
    description:
      'A minimalist writing app designed for deep focus with markdown support and end to end encryption.',
  },
  {
    client: 'Temporal',
    location: 'Remote',
    services: 'Design & Development',
    year: '2024',
    category: 'hybrid',
    description:
      'Time tracking reimagined. Track projects, visualize patterns, and generate insights with a calm interface.',
  },
  {
    client: 'Nocturne',
    location: 'Bandung, Indonesia',
    services: 'Design System',
    year: '2023',
    category: 'design',
    description:
      'A dark theme engine for developers. Dynamic color systems that adapt to content and preferences with accessibility in mind.',
  },
];

function matchesFilter(work: Work, filter: Filter) {
  if (filter === 'all') return true;
  if (filter === 'design') return work.category === 'design' || work.category === 'hybrid';
  if (filter === 'development') return work.category === 'development' || work.category === 'hybrid';
  return true;
}

function previewGradient(work: Work) {
  switch (work.category) {
    case 'design':
      return 'radial-gradient(circle at 30% 30%, rgba(79, 138, 139, 0.25), transparent 60%), radial-gradient(circle at 70% 70%, rgba(74, 111, 165, 0.22), transparent 55%)';
    case 'development':
      return 'radial-gradient(circle at 20% 60%, rgba(74, 111, 165, 0.28), transparent 60%), radial-gradient(circle at 80% 40%, rgba(79, 138, 139, 0.18), transparent 55%)';
    case 'hybrid':
    default:
      return 'radial-gradient(circle at 25% 35%, rgba(74, 111, 165, 0.25), transparent 60%), radial-gradient(circle at 75% 65%, rgba(79, 138, 139, 0.22), transparent 55%)';
  }
}

export function Works() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['80px', '-80px']);

  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState<Work | null>(null);

  const filtered = useMemo(() => works.filter((w) => matchesFilter(w, filter)), [filter]);

  const designCount = useMemo(
    () => works.filter((w) => matchesFilter(w, 'design')).length,
    []
  );
  const developmentCount = useMemo(
    () => works.filter((w) => matchesFilter(w, 'development')).length,
    []
  );

  // Hover preview follower
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { damping: 28, stiffness: 260 });
  const y = useSpring(mouseY, { damping: 28, stiffness: 260 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    mouseX.set(e.clientX + 18);
    mouseY.set(e.clientY - 120);
  };

  return (
    <section
      id="work"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActive(null)}
      className="relative min-h-screen px-6 py-32 bg-[#0E0F13] overflow-hidden scroll-mt-28"
    >
      {/* Subtle parallax background */}
      <motion.div className="absolute inset-0 opacity-5" style={{ y: bgY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4A6FA5]/20 to-transparent" />
      </motion.div>

      {/* Hover preview */}
      <motion.div
        className="hidden md:block fixed z-30 pointer-events-none"
        style={{ x, y }}
        initial={false}
        animate={{
          opacity: active ? 1 : 0,
          scale: active ? 1 : 0.95,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="relative w-[280px] h-[360px] rounded-xl border border-[#2A2D35] overflow-hidden bg-[#14161C] shadow-2xl"
          style={{
            backgroundImage: active ? previewGradient(active) : undefined,
          }}
        >
          <div className="absolute inset-0 opacity-[0.06]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }} />

          <div className="relative p-6 h-full flex flex-col justify-between">
            <div className="text-sm text-[#9A9CA3] tracking-wide" style={{ fontFamily: 'var(--font-body)' }}>
              View
            </div>

            <div>
              <div className="text-2xl text-[#E6E6E6]" style={{ fontFamily: 'var(--font-heading)' }}>
                {active?.client}
              </div>
              <div className="mt-3 text-sm text-[#9A9CA3] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                {active?.description}
              </div>
              <div className="mt-6 text-sm text-[#6F727A]" style={{ fontFamily: 'var(--font-body)' }}>
                {active?.services} · {active?.year}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 80, filter: 'blur(12px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl text-[#E6E6E6] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Creating next level
              <br />
              digital products
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-6 text-sm"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={
                'transition-colors ' +
                (filter === 'all' ? 'text-[#E6E6E6]' : 'text-[#9A9CA3] hover:text-[#E6E6E6]')
              }
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setFilter('design')}
              className={
                'transition-colors flex items-center gap-2 ' +
                (filter === 'design' ? 'text-[#E6E6E6]' : 'text-[#9A9CA3] hover:text-[#E6E6E6]')
              }
            >
              Design <span className="text-[#6F727A]">{designCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('development')}
              className={
                'transition-colors flex items-center gap-2 ' +
                (filter === 'development' ? 'text-[#E6E6E6]' : 'text-[#9A9CA3] hover:text-[#E6E6E6]')
              }
            >
              Development <span className="text-[#6F727A]">{developmentCount}</span>
            </button>
          </motion.div>
        </div>

        <div className="border-t border-[#2A2D35]">
          {/* Table header */}
          <div
            className="hidden md:grid grid-cols-12 gap-6 py-6 text-xs uppercase tracking-widest text-[#6F727A]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <div className="col-span-5">Client</div>
            <div className="col-span-3">Location</div>
            <div className="col-span-3">Services</div>
            <div className="col-span-1 text-right">Year</div>
          </div>

          {/* List */}
          <div className="divide-y divide-[#2A2D35]">
            {filtered.map((w, idx) => (
              <motion.a
                key={w.client}
                href="#"
                onMouseEnter={() => setActive(w)}
                onFocus={() => setActive(w)}
                onBlur={() => setActive(null)}
                className="group block py-7 md:py-8"
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.1, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="md:grid md:grid-cols-12 md:gap-6 items-center">
                  <div className="md:col-span-5 flex items-start justify-between gap-6">
                    <div>
                      <div
                        className="text-2xl md:text-3xl text-[#E6E6E6] group-hover:opacity-80 transition-opacity"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {w.client}
                      </div>
                      <div className="mt-2 md:hidden text-sm text-[#9A9CA3]" style={{ fontFamily: 'var(--font-body)' }}>
                        {w.location} · {w.services} · {w.year}
                      </div>
                    </div>

                    <ArrowUpRight className="w-5 h-5 text-[#6F727A] group-hover:text-[#E6E6E6] transition-colors" />
                  </div>

                  <div className="hidden md:block md:col-span-3 text-[#9A9CA3]" style={{ fontFamily: 'var(--font-body)' }}>
                    {w.location}
                  </div>
                  <div className="hidden md:block md:col-span-3 text-[#9A9CA3]" style={{ fontFamily: 'var(--font-body)' }}>
                    {w.services}
                  </div>
                  <div
                    className="hidden md:block md:col-span-1 text-right text-[#9A9CA3]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {w.year}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
