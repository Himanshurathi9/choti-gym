import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';

export const FinalCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="join" className="relative py-32 md:py-48 overflow-hidden bg-black" ref={ref}>
      {/* Background glow and noise */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-gold/15 rounded-full blur-[150px]"></div>
      </div>
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          className="text-7xl md:text-[140px] font-bebas text-white leading-[0.85] tracking-tight mb-8"
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 50 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          YOUR STRONGEST SELF<br/>
          <span className="text-gold">IS WAITING.</span>
        </motion.h2>

        <motion.p 
          className="text-xl md:text-2xl font-inter text-gray-300 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Stop waiting for the right time. The right time is right now.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
           <a href="tel:+917300001434" className="flex items-center justify-center gap-3 bg-white text-black px-10 py-5 font-bebas tracking-wider text-2xl hover:bg-gold transition-colors">
             <Phone className="w-6 h-6" />
             CALL TO JOIN
           </a>
           <a href="https://wa.me/917300001434?text=Hi,%20I%20want%20to%20join%20SD%20Fitness%20Club" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 border-2 border-white text-white px-10 py-5 font-bebas tracking-wider text-2xl hover:bg-green-600 hover:border-green-600 transition-colors">
             <MessageCircle className="w-6 h-6" />
             WHATSAPP US
           </a>
        </motion.div>

        <motion.p 
          className="mt-8 text-sm text-text-muted font-inter tracking-widest uppercase italic"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Free trial session available — no commitment needed
        </motion.p>
      </div>
    </section>
  );
};
