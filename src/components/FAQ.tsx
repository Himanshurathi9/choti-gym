import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "Do I need any prior gym experience?",
    a: "Not at all. We welcome complete beginners. Our trainer will assess your fitness level, explain everything from scratch, and build a program that's safe and effective for where you are right now."
  },
  {
    q: "Is there a joining fee?",
    a: "Yes, there is a small one-time enrollment fee. Contact us for current pricing and any ongoing offers."
  },
  {
    q: "Can women train here comfortably?",
    a: "Absolutely. SD Fitness Club is a safe, respectful, and welcoming space for everyone. Many of our members are women and we take comfort and safety seriously."
  },
  {
    q: "Do you provide diet plans?",
    a: "Yes, our trainer provides nutrition guidance as part of Pro and Elite memberships. We focus on practical, sustainable advice that works for Indian lifestyles and food habits."
  },
  {
    q: "What if I miss sessions? Can I freeze my membership?",
    a: "We're flexible. Talk to us — we accommodate genuine situations and can discuss options based on your circumstances."
  },
  {
    q: "Is parking available?",
    a: "Yes, free parking is available for all members."
  },
  {
    q: "What equipment do you have?",
    a: "We have a full range including Olympic barbell sets, dumbbells (2.5kg–50kg), cable machines, smith machine, leg press, cardio machines, and more. Everything is regularly maintained."
  },
  {
    q: "Can I try before I join?",
    a: "Yes! We offer a free trial session so you can experience the gym before committing. Call or WhatsApp us to schedule."
  }
];

export const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-bg-card border-t border-border" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bebas text-white">GOT QUESTIONS?</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border border-border bg-bg-primary rounded-sm overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-bg-secondary transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-inter text-white font-medium pr-8 text-lg">{faq.q}</span>
                <motion.div
                   animate={{ rotate: openIndex === i ? 180 : 0 }}
                   transition={{ duration: 0.3 }}
                >
                   <ChevronDown className="w-6 h-6 text-gold shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-text-muted font-inter leading-relaxed border-t border-border/50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
