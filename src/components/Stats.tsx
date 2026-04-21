import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

const AnimatedCounter = ({ end, duration = 2, inView }: { end: number, duration?: number, inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / (duration * 1000), 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return <span>{count}</span>;
};

export const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="relative py-20 bg-bg-card border-y border-border overflow-hidden" ref={ref}>
      {/* Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }}
      ></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x lg:divide-gold/30 text-center">
          
          <div className="flex flex-col">
            <div className="text-6xl md:text-8xl font-bebas text-gold">
              <AnimatedCounter end={500} inView={isInView} />+
            </div>
            <div className="text-white font-inter mt-2 uppercase tracking-widest text-sm">Members</div>
          </div>
          
          <div className="flex flex-col">
            <div className="text-6xl md:text-8xl font-bebas text-gold">
              <AnimatedCounter end={7} inView={isInView} />+
            </div>
            <div className="text-white font-inter mt-2 uppercase tracking-widest text-sm">Years Strong</div>
          </div>
          
          <div className="flex flex-col">
            <div className="text-6xl md:text-8xl font-bebas text-gold">
              <AnimatedCounter end={2000} duration={2.5} inView={isInView} />+
            </div>
            <div className="text-white font-inter mt-2 uppercase tracking-widest text-sm">Sessions/Year</div>
          </div>
          
          <div className="flex flex-col">
            <div className="text-6xl md:text-8xl font-bebas text-gold">
              <AnimatedCounter end={98} inView={isInView} />%
            </div>
            <div className="text-white font-inter mt-2 uppercase tracking-widest text-sm">Satisfaction</div>
          </div>

        </div>
      </div>
    </section>
  );
};
