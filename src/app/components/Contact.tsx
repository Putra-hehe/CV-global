import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

function formatLocalTime(date: Date) {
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

export function Contact() {
  const ref = useRef(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['50px', '-50px']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/Putra-hehe' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/putra-ramadhan-901aa9284/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
    { icon: Twitter, label: 'Twitter', href: 'https://x.com/ramadhan_p13181?s=09' },
  ];

  return (
    <section id="contact" ref={ref} className="relative min-h-screen flex items-center px-6 py-32 bg-[#14161C] overflow-hidden scroll-mt-28">
      {/* Parallax background */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A6FA5]/20 to-transparent" />
      </motion.div>

      <motion.div 
        className="max-w-4xl mx-auto w-full text-center relative z-10"
        style={{ opacity }}
      >
        <div className="space-y-12">
          <div className="overflow-hidden">
            <motion.h2 
              initial={{ opacity: 0, y: 80, filter: 'blur(12px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl text-[#E6E6E6] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              If this resonates,
              <br />
              let's talk.
            </motion.h2>
          </div>

          <div className="overflow-hidden">
            <motion.p 
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl text-[#9A9CA3] leading-relaxed max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Whether you're building something meaningful or just want to connect,
              I'm always open to thoughtful conversations.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="pt-8"
          >
            <motion.a
              href="mailto:putra@example.com"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1C24] text-[#E6E6E6] rounded-lg border border-[#2A2D35] hover:border-[#4A6FA5] transition-all duration-500 hover:shadow-lg hover:shadow-[#4A6FA5]/20 relative overflow-hidden group"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {/* Hover gradient */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(74, 111, 165, 0.1), transparent 70%)',
                }}
              />
              
              <Mail className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Get in touch</span>
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center gap-8 pt-8"
          >
            {socialLinks.map(({ icon: Icon, label, href }, index) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.8 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ 
                  scale: 1.2,
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.4 }
                }}
                className="text-[#6F727A] hover:text-[#E6E6E6] transition-colors duration-300 relative"
              >
                <Icon className="w-6 h-6" />
                
                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'radial-gradient(circle, rgba(74, 111, 165, 0.4), transparent 70%)',
                  }}
                />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-32 pt-12 border-t border-[#2A2D35] origin-center"
        >
	          <motion.div
	            initial={{ opacity: 0, y: 16 }}
	            whileInView={{ opacity: 1, y: 0 }}
	            viewport={{ once: true }}
	            transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
	            className="grid md:grid-cols-3 gap-8 text-center md:text-left"
	            style={{ fontFamily: 'var(--font-body)' }}
	          >
	            <div>
	              <div className="text-sm text-[#6F727A] mb-2">Version</div>
	              <div className="text-[#E6E6E6]">2026 Edition</div>
	            </div>
	
	            <div>
	              <div className="text-sm text-[#6F727A] mb-2">Local time</div>
	              <div className="text-[#E6E6E6]">{formatLocalTime(now)}</div>
	            </div>
	
	            <div className="md:text-right">
	              <div className="text-sm text-[#6F727A] mb-2">©</div>
	              <div className="text-[#E6E6E6]">Rizky Saputra Ramadhan</div>
	            </div>
	          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
