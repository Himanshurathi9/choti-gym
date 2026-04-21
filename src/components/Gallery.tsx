import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';
import { getGalleryImages } from '../utils/imageLoader';

const fallbackImages = [
  { src: "https://picsum.photos/seed/gym1/800/600?grayscale", text: "Gym equipment / weight area" },
  { src: "https://picsum.photos/seed/gym2/800/600?grayscale", text: "Cardio zone" },
  { src: "https://picsum.photos/seed/gym3/800/600?grayscale", text: "Training session" },
  { src: "https://picsum.photos/seed/gym4/800/600?grayscale", text: "Dumbbell racks" },
  { src: "https://picsum.photos/seed/gym5/800/600?grayscale", text: "Bench press area" },
  { src: "https://picsum.photos/seed/gym6/800/600?grayscale", text: "Gym interior wide shot" },
];

export const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-loaded images from /public/images/gallery/
  const autoImages = getGalleryImages();
  const hasCustomImages = autoImages.length > 0;
  
  const displayImages = hasCustomImages 
    ? autoImages.map((src, i) => ({ src, text: `Gallery Photo ${i + 1}` }))
    : fallbackImages;

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const nextImg = () => setCurrentIndex((prev) => (prev + 1) % displayImages.length);
  const prevImg = () => setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') nextImg();
      if (e.key === 'ArrowLeft') prevImg();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="gallery" className="py-24 overflow-hidden bg-bg-primary">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-bebas text-white leading-none">INSIDE SD FITNESS CLUB</h2>
        <p className="text-gold tracking-widest uppercase mt-4 text-sm font-inter">Every corner built for performance</p>
        {!hasCustomImages && (
          <p className="text-[#666] text-xs mt-2 italic font-inter mt-6">
            {/* CUSTOM IMAGE: Add folders to /public/images/gallery/ to replace these placeholders automatically */}
            Showing demo images. Drop photos in <code>/public/images/gallery/</code> to update.
          </p>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayImages.map((img, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative aspect-[4/3] rounded-sm overflow-hidden group border border-border hover:border-gold transition-all cursor-pointer" 
              onClick={() => openLightbox(i)}
            >
              {/* CUSTOM IMAGE: ${img.text} */}
              <img src={img.src} alt={img.text} loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-gold text-xs uppercase tracking-widest font-inter">SD FITNESS CLUB — Jodhpur</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          >
            <button onClick={() => setLightboxOpen(false)} className="absolute top-6 right-6 text-white hover:text-gold z-50">
              <X size={32} />
            </button>
            
            <button onClick={prevImg} className="absolute left-4 md:left-10 text-white hover:text-gold p-4 z-50">
              <ChevronLeft size={48} />
            </button>

            <motion.img 
              key={currentIndex}
              src={displayImages[currentIndex].src} 
              alt={displayImages[currentIndex].text}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-[90vw] object-contain border border-border"
            />

            <button onClick={nextImg} className="absolute right-4 md:right-10 text-white hover:text-gold p-4 z-50">
              <ChevronRight size={48} />
            </button>

            <p className="absolute bottom-8 text-gold uppercase tracking-[0.3em] font-bebas text-xl">
              SD FITNESS CLUB — Jodhpur {currentIndex + 1} / {displayImages.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
