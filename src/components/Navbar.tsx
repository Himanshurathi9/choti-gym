import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-primary/90 backdrop-blur-md py-4 border-b border-border' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
          <a href="#" className="text-3xl font-bebas text-gold tracking-widest z-50">SD FITNESS CLUB</a>
          
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Programs', 'Gallery', 'About', 'Reviews', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="text-white text-sm font-inter uppercase tracking-wider hover:text-gold transition-colors"
              >
                {link}
              </a>
            ))}
            <a href="#join" className="bg-gold text-black font-bebas text-xl px-6 py-2 hover:bg-gold-light transition-colors relative group overflow-hidden">
              <span className="relative z-10">JOIN NOW</span>
              <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-0"></div>
            </a>
          </div>

          <button 
            className="md:hidden text-white z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-bg-secondary z-40 flex flex-col items-center justify-center gap-8"
          >
            {['Home', 'Programs', 'Gallery', 'About', 'Reviews', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="text-4xl font-bebas text-white hover:text-gold transition-colors"
              >
                {link}
              </a>
            ))}
            <a href="#join" onClick={() => setMobileOpen(false)} className="bg-gold text-black font-bebas text-3xl px-12 py-4 mt-4">
              JOIN NOW
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
