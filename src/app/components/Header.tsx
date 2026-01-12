import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

type HeaderProps = {
  onOpenMenu: () => void;
};

export function Header({ onOpenMenu }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-500' +
        (isScrolled
          ? ' bg-[#0E0F13]/70 backdrop-blur-md border-b border-[#2A2D35]'
          : ' bg-transparent')
      }
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a
          href="#home"
          className="text-sm md:text-base text-[#E6E6E6] tracking-wide hover:opacity-80 transition-opacity"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Rizky Saputra
        </a>

        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#9A9CA3]" style={{ fontFamily: 'var(--font-body)' }}>
            <a href="#work" className="hover:text-[#E6E6E6] transition-colors">Work</a>
            <a href="#about" className="hover:text-[#E6E6E6] transition-colors">About</a>
            <a href="#contact" className="hover:text-[#E6E6E6] transition-colors">Contact</a>
          </nav>

          <button
            type="button"
            onClick={onOpenMenu}
            className="text-sm md:text-base text-[#E6E6E6] border-b border-transparent hover:border-[#E6E6E6] transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Menu
          </button>
        </div>
      </div>
    </motion.header>
  );
}
