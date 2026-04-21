import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export const Coach = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="coach" className="py-24 bg-bg-primary overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Silhouette */}
        <motion.div 
          className="relative h-[500px] md:h-[700px] flex items-center justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
        >
          {/* Gold Aura */}
          <div className="absolute inset-0 bg-gold/20 blur-[100px] rounded-full w-3/4 h-3/4 m-auto"></div>
          
          {/* CUSTOM IMAGE: Professional headshot of head trainer/coach */}
          {/* Updated to load specific custom image from folder */}
          <div className="relative z-10 w-full h-full flex flex-col justify-end items-center opacity-80 mix-blend-luminosity brightness-50 contrast-150 grayscale hover:grayscale-0 hover:mix-blend-normal hover:brightness-100 hover:contrast-100 transition-all duration-700 cursor-pointer overflow-hidden rounded-[40px] shadow-2xl" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 90%, 50% 100%, 0% 90%)'}}>
            <img 
              src="/images/coach/head-trainer.jpg" 
              onError={(e) => { e.currentTarget.src = 'https://picsum.photos/seed/coachsilhouette/600/800'; }}
              loading="lazy"
              alt="Head Coach SD Fitness Club" 
              className="object-cover object-center w-full h-full"
            />
          </div>

          <div className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-overlay w-full text-center">
            <span className="text-[150px] font-bebas text-gold/60 leading-none whitespace-nowrap opacity-60">THE COACH</span>
          </div>
        </motion.div>

        {/* Right Side: Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="uppercase tracking-[0.2em] text-gold font-bebas mb-4">Your Guide</div>
          <h2 className="text-5xl md:text-7xl font-bebas text-white mb-8 leading-[0.9]">ONE COACH.<br/>TOTAL DEDICATION.</h2>
          
          <p className="text-text-muted font-inter text-lg mb-8 leading-relaxed">
            At SD Fitness Club, you work directly with our head trainer — a certified 
            fitness professional with years of experience transforming bodies of all 
            types. No rotating staff, no guesswork. Every member gets consistent, 
            personalized attention and a program built specifically for their goals.
          </p>

          <ul className="space-y-4 mb-10">
            {[
              "Certified Personal Trainer (CPT)",
              "Strength & Conditioning Specialist",
              "Nutrition Guidance Certified",
              "7+ Years Coaching Experience",
              "Specializes in Body Recomposition & Strength"
            ].map((cert, i) => (
              <li key={i} className="flex items-center gap-3 font-inter text-white">
                <CheckCircle2 className="text-gold w-5 h-5 shrink-0" />
                {cert}
              </li>
            ))}
          </ul>

          <blockquote className="border-l-4 border-gold pl-6 py-2">
            <p className="text-xl font-inter italic text-gray-300 mb-2">
              "I don't just train bodies — I build discipline, consistency, and 
              confidence. Your transformation starts the moment you walk through 
              that door."
            </p>
            <cite className="text-gold font-bebas tracking-wide block">— Head Trainer, SD Fitness Club</cite>
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
};
