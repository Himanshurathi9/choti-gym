import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: "STARTER",
    duration: "Monthly",
    price: "Contact for Price",
    features: [
      "Full Gym Access",
      "Locker Access",
      "Basic Guidance"
    ],
    popular: false,
  },
  {
    name: "PRO",
    duration: "3 Months",
    price: "Contact for Price",
    features: [
      "Everything in Starter",
      "Personal Assessment",
      "Custom Program Built",
      "Nutrition Tips",
      "Progress Tracking"
    ],
    popular: true,
  },
  {
    name: "ELITE",
    duration: "6 Months",
    price: "Contact for Price",
    features: [
      "Everything in Pro",
      "Priority Coach Access",
      "Monthly Reassessment",
      "Body Composition Tracking",
      "Supplement Guidance"
    ],
    popular: false,
  }
];

export const Pricing = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="pricing" className="py-24 bg-bg-secondary border-t border-border overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bebas text-white">INVEST IN YOURSELF</h2>
          <p className="text-text-muted mt-4 font-inter">Simple pricing. No hidden fees. No contracts.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`relative bg-bg-card border ${plan.popular ? 'border-gold shadow-[0_0_30px_rgba(201,168,76,0.15)] md:scale-110 z-10' : 'border-border'} p-8 rounded-sm flex flex-col h-full`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black font-bebas tracking-widest px-4 py-1 text-sm">
                  MOST POPULAR
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bebas text-white tracking-widest">{plan.name}</h3>
                <div className="text-gold font-inter text-sm uppercase tracking-widest mt-1 mb-6">{plan.duration}</div>
                <div className="text-2xl font-bebas text-white tracking-wide border-y border-border py-4">{plan.price}</div>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-gray-300 font-inter text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="https://wa.me/917300001434" 
                target="_blank"
                rel="noreferrer"
                className={`w-full py-4 text-center font-bebas text-xl tracking-widest transition-colors ${plan.popular ? 'bg-gold text-black hover:bg-gold-light' : 'border border-gold text-gold hover:bg-gold hover:text-black'}`}
              >
                ENQUIRE NOW
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-text-muted mt-16 font-inter text-sm">
          All plans include full gym access, locker room, and free parking. Ask about student discounts.
        </p>
      </div>
    </section>
  );
};
