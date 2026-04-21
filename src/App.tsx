import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import { ChevronDown, MessageCircle } from 'lucide-react';

// Import all sections
import { Navbar } from './components/Navbar';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Programs } from './components/Programs';
import { Stats } from './components/Stats';
import { Coach } from './components/Coach';
import { Equipment } from './components/Equipment';
import { Timeline } from './components/Timeline';
import { Pricing } from './components/Pricing';
import { Reviews } from './components/Reviews';
import { Features } from './components/Features';
import { BeforeAfter } from './components/BeforeAfter';
import { Info } from './components/Info';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { getHeroImages } from './utils/imageLoader';

// --- SECTION 1: HERO ---
const Hero = () => {
  const [bgIndex, setBgIndex] = useState(0);

  const heroImages = getHeroImages();
  const hasCustomImages = heroImages.length > 0;

  useEffect(() => {
    if (heroImages.length > 1) {
      const interval = setInterval(() => {
        setBgIndex((prev) => (prev + 1) % heroImages.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [heroImages.length]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with auto images or placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] z-0">
        {hasCustomImages ? (
          heroImages.map((src, i) => (
            <div 
              key={src}
              className={`absolute inset-0 transition-opacity duration-1000 ${i === bgIndex ? 'opacity-40' : 'opacity-0'}`}
              style={{
                backgroundImage: `url('${src}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
          ))
        ) : (
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/gymdark/1920/1080?blur=2')] bg-cover bg-center opacity-40 mix-blend-overlay grayscale"></div>
        )}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div 
           className="overflow-hidden mb-6"
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.1 }}
        >
          <motion.h1 
            className="text-6xl md:text-[120px] leading-none font-bebas text-white"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            WHERE <span className="text-gold">IRON</span> MEETS IRON
          </motion.h1>
        </motion.div>
        
        <motion.p 
          className="text-xl md:text-2xl text-text-muted mb-8 tracking-wide uppercase font-inter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          SD FITNESS CLUB — JODHPUR'S HARDEST TRAINING GROUND
        </motion.p>
        
        <motion.div 
          className="h-[2px] bg-gold mb-12 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1, ease: "easeInOut" }}
          style={{ width: "160px" }}
        />
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 font-bebas text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <a href="#pricing" className="bg-gold text-black px-10 py-4 hover:bg-gold-light transition-colors relative overflow-hidden group">
            <span className="relative z-10">JOIN NOW</span>
          </a>
          <a href="#about" className="border-2 border-white text-white px-10 py-4 hover:bg-white hover:text-black transition-colors relative">
            EXPLORE GYM
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-32 md:bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="w-8 h-8 text-gold" />
      </motion.div>

      {/* Floating Stats */}
      <motion.div 
        className="absolute -bottom-16 sm:bottom-0 sm:translate-y-1/2 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <div className="bg-bg-card/90 backdrop-blur-md border border-border p-6 shadow-2xl flex flex-wrap justify-between items-center text-center gap-4 rounded-sm">
          <div className="flex-1"><span className="text-gold font-bebas text-3xl">500+</span><div className="text-sm text-text-muted">Members</div></div>
          <div className="w-px h-10 bg-border hidden sm:block"></div>
          <div className="flex-1"><span className="text-gold font-bebas text-3xl">7+</span><div className="text-sm text-text-muted">Years Strong</div></div>
          <div className="w-px h-10 bg-border hidden sm:block"></div>
          <div className="flex-1"><span className="text-gold font-bebas text-3xl">Elite</span><div className="text-sm text-text-muted">Coaching</div></div>
          <div className="w-px h-10 bg-border hidden sm:block"></div>
          <div className="flex-1"><span className="text-gold font-bebas text-3xl">5AM-10PM</span><div className="text-sm text-text-muted">Open Daily</div></div>
        </div>
      </motion.div>
    </section>
  );
};

// Top Scroll Progress Bar
const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gold z-[60] origin-left"
      style={{ scaleX }}
    />
  );
};

const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/917300001434" 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-8 h-8 group-hover:animate-pulse" />
      <span className="absolute -top-10 right-0 bg-bg-card border border-border text-xs px-3 py-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-inter shadow-lg">
        Chat with us!
      </span>
    </a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary font-inter text-white selection:bg-gold selection:text-black">
      <ProgressBar />
      <FloatingWhatsApp />
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Programs />
      <Stats />
      <Coach />
      <Equipment />
      <Timeline />
      <Pricing />
      <Reviews />
      <Features />
      <BeforeAfter />
      <Info />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
