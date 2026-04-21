import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

const features = [
  { icon: '🎯', title: "Personalized Programs", desc: "No two members get the same routine" },
  { icon: '💎', title: "Premium Facilities", desc: "Top-tier equipment and environment" },
  { icon: '🔐', title: "Secure Lockers", desc: "Keep your valuables safe while you train" },
  { icon: '📊', title: "Progress Tracking", desc: "We measure what matters" },
  { icon: '⏰', title: "Flexible Hours", desc: "Open from 5AM to 10PM daily" },
  { icon: '🚗', title: "Free Parking", desc: "No stress before your workout" },
  { icon: '🧼', title: "Hygiene First", desc: "Cleaned multiple times daily" },
  { icon: '🎵', title: "High-Energy Music", desc: "Curated playlists to keep you pumped" },
  { icon: '👥', title: "Supportive Community", desc: "Members who motivate each other" },
];

export const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="py-24 bg-bg-secondary border-t border-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bebas text-white">THE SD DIFFERENCE</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-primary border border-border p-8 rounded-sm hover:border-gold/50 hover:bg-bg-card transition-colors flex items-start gap-4"
            >
              <div className="text-4xl">{feat.icon}</div>
              <div>
                <h3 className="text-xl font-bebas tracking-wide text-white mb-1">{feat.title}</h3>
                <p className="text-text-muted text-sm font-inter leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
