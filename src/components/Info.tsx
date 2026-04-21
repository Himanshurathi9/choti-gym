import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { MapPin, Phone, Instagram } from 'lucide-react';

export const Info = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="contact" className="py-24 bg-bg-primary overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        
        {/* HOURS */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
           transition={{ duration: 0.8 }}
        >
          <div className="uppercase tracking-[0.2em] text-gold text-sm font-bebas mb-2">TRAINING HOURS</div>
          <h2 className="text-4xl font-bebas text-white tracking-widest mb-8">HOURS OF OPERATION</h2>
          
          <div className="border border-gold rounded-sm overflow-hidden bg-bg-card">
            <div className="flex justify-between p-6 border-b border-border">
              <span className="font-inter text-white">Monday–Friday</span>
              <span className="font-bebas text-gold tracking-widest text-xl">5:00 AM – 10:00 PM</span>
            </div>
            <div className="flex justify-between p-6 border-b border-border">
              <span className="font-inter text-white">Saturday</span>
              <span className="font-bebas text-gold tracking-widest text-xl">5:00 AM – 8:00 PM</span>
            </div>
            <div className="flex justify-between p-6">
              <span className="font-inter text-white">Sunday</span>
              <span className="font-bebas text-gold tracking-widest text-xl">7:00 AM – 12:00 PM</span>
            </div>
          </div>
          
          <p className="mt-6 text-sm text-text-muted font-inter italic">
            "Special sessions by appointment — contact us for early/late access"
          </p>
        </motion.div>

        {/* LOCATION */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="uppercase tracking-[0.2em] text-gold text-sm font-bebas mb-2">FIND US</div>
          <h2 className="text-4xl font-bebas text-white tracking-widest mb-8">LOCATION & CONTACT</h2>
          
          <div className="bg-bg-card border border-border p-8 rounded-sm">
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold w-6 h-6 shrink-0 mt-1" />
                <div className="font-inter text-white">
                  <p className="font-medium text-lg mb-1">Daly Bai Mandir Pal,</p>
                  <p className="text-text-muted">Jaisalmer Bypass Rd, Jodhpur, Rajasthan 342014</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Phone className="text-gold w-6 h-6 shrink-0" />
                <div className="font-inter text-white">
                  <a href="tel:+917300001434" className="hover:text-gold transition-colors block">07300001434</a>
                  <a href="https://wa.me/917300001434" className="hover:text-green-500 transition-colors block text-sm text-text-muted mt-1">WhatsApp: 07300001434</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Instagram className="text-gold w-6 h-6 shrink-0" />
                <div className="font-inter text-white">
                  <a href="#" className="hover:text-gold transition-colors block">@sdfitnessclub.jodhpur</a>
                </div>
              </div>
            </div>

            <div className="h-48 bg-bg-secondary border border-border rounded-sm relative flex items-center justify-center overflow-hidden group mb-8">
              {/* Fake map bg */}
              <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/map/600/400')] bg-cover bg-center grayscale mix-blend-overlay transition-transform duration-700 group-hover:scale-110"></div>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="relative z-10 bg-black/80 backdrop-blur-sm border border-gold text-gold font-inter px-6 py-3 hover:bg-gold hover:text-black transition-colors rounded-full flex items-center gap-2"
              >
                📍 Open in Google Maps
              </a>
            </div>

            {/* Contact Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <h3 className="font-bebas tracking-wide text-2xl text-white mb-4">SEND A MESSAGE</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="bg-bg-primary border border-border p-3 rounded-sm font-inter text-white focus:outline-none focus:border-gold transition-colors" />
                <input type="tel" placeholder="Phone Number" className="bg-bg-primary border border-border p-3 rounded-sm font-inter text-white focus:outline-none focus:border-gold transition-colors" />
              </div>
              <select className="w-full bg-bg-primary border border-border p-3 rounded-sm font-inter text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                <option value="">Select your goal</option>
                <option value="weight_loss">Weight Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="general_fitness">General Fitness</option>
                <option value="other">Other</option>
              </select>
              <textarea placeholder="Message" rows={3} className="w-full bg-bg-primary border border-border p-3 rounded-sm font-inter text-white focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
              <button type="submit" className="w-full bg-gold text-black font-bebas text-xl py-3 hover:bg-gold-light transition-colors">
                SEND INQUIRY
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
