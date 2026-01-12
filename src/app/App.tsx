import { ScrollProgress } from './components/ScrollProgress';
import { Header } from './components/Header';
import { MenuOverlay } from './components/MenuOverlay';
import { Intro } from './components/Intro';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Works } from './components/Works';
import { Process } from './components/Process';
import { Writing } from './components/Writing';
import { Contact } from './components/Contact';
import { useState } from 'react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative bg-[#0E0F13] min-h-screen overflow-x-hidden">
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      <Header onOpenMenu={() => setMenuOpen(true)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Signature motion element - scroll progress */}
      <ScrollProgress />
      
      <Hero />
      <About />
      <Works />
      <Process />
      <Writing />
      <Contact />
    </div>
  );
}
