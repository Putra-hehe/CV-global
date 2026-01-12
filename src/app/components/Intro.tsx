import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';

type IntroProps = {
  onDone: () => void;
};

export function Intro({ onDone }: IntroProps) {
  const greetings = useMemo(
    () => ['Hello', 'Bonjour', 'Ciao', 'Olá', 'おい', 'Hallå', 'Guten tag', 'Hallo'],
    []
  );

  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Respect reduced motion.
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReduced) {
      onDone();
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((i) => i + 1);
    }, 170);

    const finish = window.setTimeout(() => {
      setLeaving(true);
      window.setTimeout(() => onDone(), 450);
    }, 170 * (greetings.length + 2));

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(finish);
    };
  }, [greetings.length, onDone]);

  const greeting = greetings[index % greetings.length];

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0E0F13]"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="px-6 text-center">
        <motion.h2
          key={greeting}
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl text-[#E6E6E6]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {greeting}
        </motion.h2>
        <div className="mt-6 text-sm text-[#9A9CA3] tracking-wide" style={{ fontFamily: 'var(--font-body)' }}>
          Loading portfolio
        </div>
      </div>
    </motion.div>
  );
}
