import React from 'react';
import { Instagram, Dumbbell } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bg-primary border-t-2 border-gold pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Col 1 */}
          <div>
            <a href="#" className="text-4xl font-bebas text-gold tracking-widest block mb-4">SD FITNESS CLUB</a>
            <p className="text-text-muted font-inter tracking-widest uppercase text-sm">Built for results.</p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-bebas tracking-widest text-xl mb-6">QUICK LINKS</h4>
            <div className="grid grid-cols-2 gap-4">
              {['Home', 'Programs', 'Gallery', 'Trainer', 'Pricing', 'Contact'].map((link) => (
                <a key={link} href={`#${link === 'Trainer' ? 'coach' : link.toLowerCase()}`} className="text-text-muted hover:text-gold font-inter text-sm transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-bebas tracking-widest text-xl mb-6">CONTACT</h4>
            <div className="space-y-3 font-inter text-sm text-text-muted">
              <p>Daly Bai Mandir Pal, Jaisalmer Bypass Rd, Jodhpur</p>
              <p className="hover:text-white transition-colors cursor-pointer">Phone: 07300001434</p>
              <p className="hover:text-green-500 transition-colors cursor-pointer">WhatsApp: 07300001434</p>
              <a href="#" className="inline-flex items-center gap-2 mt-4 text-gold hover:text-white transition-colors">
                <Instagram size={20} />
                <span>@sdfitnessclub.jodhpur</span>
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted font-inter text-xs">
            © 2017–2025 SD Fitness Club, Jodhpur. All rights reserved.
          </p>
          <div className="text-text-muted">
             <Dumbbell size={16} />
          </div>
          <p className="text-text-muted font-inter text-xs">
            Designed to push you further
          </p>
        </div>
      </div>
    </footer>
  );
};
