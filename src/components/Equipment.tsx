import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Dumbbell, Repeat, Activity, Target, Image as ImageIcon } from 'lucide-react';
import { getEquipmentImages } from '../utils/imageLoader';

const equipmentList = [
  { icon: Dumbbell, name: "Olympic Barbell Sets", desc: "Competition grade plates and bars" },
  { icon: Repeat, name: "Cable & Pulley Machines", desc: "Smooth constant tension" },
  { icon: Target, name: "Smith Machine", desc: "Controlled multi-plane movements" },
  { icon: Dumbbell, name: "Adjustable Benches", desc: "Heavy-duty for heavy lifts" },
  { icon: Dumbbell, name: "Leg Press Machine", desc: "High capacity load capable" },
  { icon: Activity, name: "Cardio Zone", desc: "Treadmills and assault bikes" },
  { icon: Dumbbell, name: "Dumbbell Rack", desc: "2.5kg to 50kg pairs" },
  { icon: Repeat, name: "Resistance Bands", desc: "Complete sets and cables" },
];

export const Equipment = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const autoImages = getEquipmentImages();
  const hasCustomImages = autoImages.length > 0;

  return (
    <section className="py-24 bg-bg-secondary border-t border-border overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-5xl md:text-7xl font-bebas text-white">WORLD-CLASS EQUIPMENT</h2>
        <p className="text-text-muted mt-4 font-inter">Tools built for serious athletes — and those ready to become one</p>
      </div>

      <div className="flex overflow-x-auto gap-6 px-6 pb-12 hide-scrollbar snap-x cursor-grab active:cursor-grabbing">
        {hasCustomImages ? (
          autoImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="snap-start min-w-[280px] md:min-w-[350px] aspect-[4/3] bg-bg-card rounded-sm overflow-hidden group border border-border hover:border-gold transition-all relative shrink-0"
            >
              <img src={src} alt="Gym Equipment" loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-gold font-bebas text-xl">EQUIPMENT {i + 1}</span>
              </div>
            </motion.div>
          ))
        ) : (
          equipmentList.map((eq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="snap-start min-w-[280px] bg-bg-card border border-border p-6 rounded-sm border-b-4 border-b-transparent hover:border-b-gold transition-all group hover:-translate-y-2 relative overflow-hidden shrink-0"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <eq.icon className="w-12 h-12 text-white group-hover:text-gold transition-colors mb-6 group-hover:drop-shadow-[0_0_8px_rgba(201,168,76,0.5)]" />
               <h3 className="text-2xl font-bebas text-white tracking-wide mb-2">{eq.name}</h3>
               <p className="text-sm font-inter text-text-muted">{eq.desc}</p>
            </motion.div>
          ))
        )}
      </div>
      
      {!hasCustomImages && (
        <div className="text-center px-6 mt-4">
          <p className="text-[#666] text-xs italic font-inter">
            Drop real equipment photos in <code>/public/images/equipment/</code> to automatically replace these icon cards.
          </p>
        </div>
      )}
    </section>
  );
};
