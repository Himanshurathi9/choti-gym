import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Zap, Flame, Trophy } from 'lucide-react';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-bg-secondary relative overflow-hidden pt-40" ref={ref}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block text-gold font-bebas tracking-[0.2em] text-sm mb-4 border-l-2 border-gold pl-3">OUR STORY</div>
          <h2 className="text-5xl md:text-7xl font-bebas text-white leading-[0.9] mb-8">
            NOT JUST A GYM.<br/>A PROVING GROUND.
          </h2>
          
          <p className="text-text-muted text-lg font-inter leading-relaxed mb-10">
            SD Fitness Club was built on one belief — that ordinary people can achieve 
            extraordinary results with the right environment, the right guidance, and 
            the right mindset. Located in the heart of Jodhpur, we've been transforming 
            bodies and minds since 2017. No gimmicks. No shortcuts. Just iron, sweat, 
            and results.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: Zap, title: "Elite Equipment", desc: "Premium machines and free weights" },
              { icon: Flame, title: "Expert Coaching", desc: "Personalized programs that deliver" },
              { icon: Trophy, title: "Proven Results", desc: "Hundreds of transformations" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-bg-card border border-border flex items-center justify-center text-gold shrink-0 hover:scale-110 hover:bg-gold hover:text-black transition-all">
                  <feature.icon size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bebas tracking-wide text-xl">{feature.title}</h4>
                  <p className="text-text-muted text-sm font-inter">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[600px] w-full mt-10 md:mt-0"
        >
          {/* CUSTOM IMAGE: Gym interior or coach photo */}
          {/* Image Placeholder with dark gold tones */}
          {/* Updated to load specific custom image from folder */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2a220a] to-[#0a0a0a] border border-border z-10 hover:border-gold transition-colors duration-500 overflow-hidden">
            <img 
              src="/images/about/gym-interior.jpg" 
              onError={(e) => { e.currentTarget.src = 'https://picsum.photos/seed/gymabout/800/1000'; }}
              loading="lazy" 
              alt="About SD Fitness Club" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
          
          {/* Gold Corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold z-20 m-4"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold z-20 m-4"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold z-20 m-4"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold z-20 m-4"></div>

          {/* Floating Badge */}
          <motion.div 
            className="absolute -left-8 -bottom-8 w-32 h-32 rounded-full bg-gold/10 border border-gold backdrop-blur-md flex flex-col items-center justify-center text-gold z-30 shadow-xl"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            <div className="font-bebas text-3xl tracking-widest leading-none">EST.</div>
            <div className="font-bebas text-4xl tracking-widest leading-none">2017</div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};
