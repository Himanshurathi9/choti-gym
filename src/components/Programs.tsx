import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Dumbbell, Activity, ShieldPlus, ArrowDownToDot, RefreshCcw, HandHeart } from 'lucide-react';

const programsData = [
  {
    icon: Dumbbell,
    title: "STRENGTH TRAINING",
    desc: "Build raw power and muscle mass with our structured progressive overload programs. Free weights, barbells, and machines — all available."
  },
  {
    icon: ShieldPlus,
    title: "BODYBUILDING",
    desc: "Sculpt your physique with targeted hypertrophy training. We guide you through split routines designed for maximum muscle development."
  },
  {
    icon: RefreshCcw,
    title: "FUNCTIONAL FITNESS",
    desc: "Real-world strength through compound movements. Improve mobility, stability, and athletic performance in daily life."
  },
  {
    icon: ArrowDownToDot,
    title: "WEIGHT LOSS",
    desc: "Science-backed fat loss programs combining resistance training and cardio strategies. Sustainable results without crash diets."
  },
  {
    icon: Activity,
    title: "FLEXIBILITY & MOBILITY",
    desc: "Improve range of motion, prevent injuries, and recover faster. Perfect as a standalone program or complement to strength training."
  },
  {
    icon: HandHeart,
    title: "BEGINNER BOOTCAMP",
    desc: "New to the gym? Our beginner-friendly program eases you in with proper form coaching, simple routines, and zero intimidation."
  }
];

export const Programs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="programs" className="py-24 bg-bg-secondary border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bebas text-white">TRAIN WITH PURPOSE</h2>
          <p className="text-text-muted mt-4 font-inter">Programs designed to push your limits and deliver real results</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programsData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-card p-8 border-t-2 border-gold rounded-sm group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <item.icon className="w-10 h-10 text-gold mb-6 relative z-10" />
              <h3 className="text-2xl font-bebas text-white mb-4 relative z-10 tracking-widest">{item.title}</h3>
              <p className="text-text-muted font-inter text-sm leading-relaxed relative z-10 group-hover:text-gray-300 transition-colors">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
