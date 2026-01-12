import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

function formatLocalTime(date: Date) {
  // Example: 09:41 PM GMT+7
  const time = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  const tz = new Intl.DateTimeFormat(undefined, {
    timeZoneName: 'short',
  })
    .formatToParts(date)
    .find((p) => p.type === 'timeZoneName')?.value;

  return tz ? `${time} ${tz}` : time;
}

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const navLinks = useMemo(
    () => [
      { href: '#home', label: 'Home' },
      { href: '#work', label: 'Work' },
      { href: '#about', label: 'About' },
      { href: '#contact', label: 'Contact' },
    ],
    []
  );

  const socials = useMemo(
    () => [
      { href: '#', label: 'Awwwards' },
      { href: 'https://www.instagram.com/rizkysaputraramadhan_?igsh=MXI2bGM0NTMzcGFlcw==', label: 'Instagram' },
      { href: 'https://x.com/ramadhan_p13181?s=09', label: 'Twitter' },
      { href: 'https://www.linkedin.com/in/putra-ramadhan-901aa9284/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
    ],
    []
  );

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <div
      className={
        'fixed inset-0 z-[60] ' +
        (open ? 'pointer-events-auto' : 'pointer-events-none')
      }
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <motion.button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 w-full h-full cursor-default"
        style={{ background: 'rgba(14, 15, 19, 0.65)' }}
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Panel */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : 16 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 py-10 h-full flex flex-col">
          <div className="flex items-center justify-between">
            <div className="text-sm text-[#9A9CA3] tracking-wide" style={{ fontFamily: 'var(--font-body)' }}>
              Navigation
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-sm md:text-base text-[#E6E6E6] border-b border-transparent hover:border-[#E6E6E6] transition-colors"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Close
            </button>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-16 flex-1">
            <div>
              <div className="space-y-6">
                {navLinks.map((l, idx) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={onClose}
                    className="block text-4xl md:text-5xl text-[#E6E6E6] hover:opacity-80 transition-opacity"
                    style={{ fontFamily: 'var(--font-heading)' }}
                    initial={false}
                    animate={{ opacity: open ? 1 : 0, y: open ? 0 : 10 }}
                    transition={{
                      duration: 0.55,
                      delay: open ? 0.05 + idx * 0.05 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm text-[#9A9CA3] tracking-wide mb-6" style={{ fontFamily: 'var(--font-body)' }}>
                Socials
              </div>
              <div className="space-y-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="block text-lg text-[#E6E6E6] hover:opacity-80 transition-opacity"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#2A2D35]">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-sm text-[#9A9CA3] mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                      Version
                    </div>
                    <div className="text-[#E6E6E6]" style={{ fontFamily: 'var(--font-body)' }}>
                      2026 Edition
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-[#9A9CA3] mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                      Local time
                    </div>
                    <div className="text-[#E6E6E6]" style={{ fontFamily: 'var(--font-body)' }}>
                      {formatLocalTime(now)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#2A2D35] flex items-center justify-between">
            <a
              href="#home"
              onClick={onClose}
              className="text-sm text-[#9A9CA3] hover:text-[#E6E6E6] transition-colors"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              © Code by Rizky
            </a>

            <a
              href="#contact"
              onClick={onClose}
              className="text-sm text-[#E6E6E6] border-b border-[#4A6FA5] hover:border-[#E6E6E6] transition-colors"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
