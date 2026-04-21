import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

const timelineData = [
  {
    week: "WEEK 1-2",
    title: "Assessment & Foundation",
    desc: "Free body assessment, goal setting, beginner routine built, form coaching begins.",
    emoji: "🎯"
  },
  {
    week: "WEEK 3-4",
    title: "Building the Habit",
    desc: "Routine locked in, intensity increases, first visible changes begin, nutrition guidance starts.",
    emoji: "⚙️"
  },
  {
    week: "WEEK 5-8",
    title: "The Grind Phase",
    desc: "Progressive overload begins, strength numbers climbing, body composition shifting, coach adjusts program.",
    emoji: "🔥"
  },
  {
    week: "WEEK 9-10",
    title: "Breaking Through",
    desc: "You push past plateaus. Energy levels soaring. People start noticing. You feel it.",
    emoji: "🚀"
  },
  {
    week: "WEEK 11-12",
    title: "The Transformation",
    desc: "Measurable results. Photos compared. New targets set. You're not the same person who walked in on Day 1.",
    emoji: "🏆"
  }
];

export const Timeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 bg-bg-primary" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bebas text-white">YOUR JOURNEY STARTS HERE</h2>
          <p className="text-text-muted mt-4 font-inter tracking-widest uppercase">The 12-Week Transformation</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 rounded-full overflow-hidden">
             <motion.div 
               className="w-full bg-gold"
               initial={{ height: 0 }}
               animate={isInView ? { height: '100%' } : { height: 0 }}
               transition={{ duration: 2, ease: "easeInOut" }}
             ></motion.div>
          </div>

          <div className="space-y-12">
            {timelineData.map((item, i) => (
              <div key={i} className={`flex flex-col md:flex-row items-center justify-between w-full ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Empty Space for layout */}
                <div className="hidden md:block w-[45%]"></div>
                
                {/* Center Node */}
                <motion.div 
                  className="absolute left-[20px] md:left-1/2 w-8 h-8 rounded-full bg-bg-primary border-4 border-gold -translate-x-1/2 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.3)]"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: 0.2 + i * 0.3 }}
                >
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                </motion.div>

                {/* Card */}
                <motion.div 
                  className="w-full md:w-[45%] pl-12 md:pl-0"
                  initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.2 }}
                >
                  <div className="bg-bg-card p-6 border border-border rounded-sm hover:border-gold/50 transition-colors duration-300 relative group overflow-hidden">
                    <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-gold font-bebas text-xl tracking-wider">{item.week}</span>
                        <span className="text-2xl">{item.emoji}</span>
                      </div>
                      <h3 className="text-2xl font-bebas text-white mb-2">{item.title}</h3>
                      <p className="text-text-muted font-inter text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
