import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { X, Check } from 'lucide-react';
import { getTransformationImages } from '../utils/imageLoader';

export const BeforeAfter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const autoImages = getTransformationImages();
  const hasCustomImages = autoImages.length > 0;

  return (
    <section className="py-24 bg-bg-card relative overflow-hidden" ref={ref}>
      {/* Texture background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-black to-black"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-bebas text-white">THE TRANSFORMATION IS REAL</h2>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row">
        {/* LEFT */}
        <motion.div 
          className="flex-1 bg-black/60 backdrop-blur-md p-10 md:p-16 border border-border md:rounded-l-lg border-r-0"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="font-bebas text-3xl tracking-widest text-[#666] mb-8">BEFORE SD FITNESS CLUB</h3>
          <ul className="space-y-6">
            {[
              "Waking up tired every morning",
              "No energy for family or work",
              "Self-conscious about your body",
              "No consistency, no results",
              "Trying everything and failing"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-[#666] font-inter line-through">
                <X className="w-5 h-5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CENTER DIVIDER (Mobile hidden or adapted, desktop vertical) */}
        <div className="relative md:w-0 h-16 md:h-auto z-20 flex items-center justify-center">
           <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 md:h-full md:w-1 bg-gradient-to-r md:bg-gradient-to-b from-transparent via-gold to-transparent"></div>
           <a href="#pricing" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-black font-bebas text-xl tracking-widest px-6 py-2 whitespace-nowrap hover:bg-gold-light transition-colors hover:scale-105 active:scale-95 duration-200">
             JOIN NOW
           </a>
        </div>

        {/* RIGHT */}
        <motion.div 
          className="flex-1 bg-gradient-to-br from-bg-card to-black p-10 md:p-16 border-t md:border-t-0 border-border md:border-l-0 md:rounded-r-lg relative overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* CUSTOM IMAGE: Member transformation before/after half background overlay */}
          {/* Subtle gold glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[100px] rounded-full z-0"></div>

          <h3 className="font-bebas text-3xl tracking-widest text-gold mb-8 relative z-10">AFTER SD FITNESS CLUB</h3>
          <ul className="space-y-6 relative z-10">
            {[
              "Energized for the whole day",
              "Stronger, fitter, more confident",
              "A routine that you actually stick to",
              "Real, measurable, visible results",
              "A version of yourself you're proud of"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-white font-inter">
                <Check className="w-6 h-6 text-gold shrink-0 mb-1" strokeWidth={3} />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      {hasCustomImages ? (
        <div className="max-w-7xl mx-auto mt-16 px-6 relative z-10 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {autoImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="relative aspect-square border-2 border-border hover:border-gold transition-colors duration-300 rounded-sm overflow-hidden"
            >
              <img src={src} alt={`Transformation ${i+1}`} loading="lazy" className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 mt-8 relative z-10 text-center">
          <p className="text-[#666] text-xs italic font-inter">
            Drop before/after photos into <code>/public/images/transformations/</code> to display them here automatically.
          </p>
        </div>
      )}
    </section>
  );
};
