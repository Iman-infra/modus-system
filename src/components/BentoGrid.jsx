'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

const items = [
  { id: 1, title: "The Craft", size: "col-span-1 md:col-span-2 md:row-span-2 aspect-square md:aspect-auto", url: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800" },
  { id: 2, title: "Precision", size: "col-span-1 md:col-span-1 md:row-span-1 aspect-square md:aspect-auto", url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600" },
  { id: 3, title: "Heritage", size: "col-span-1 md:col-span-1 md:row-span-2 aspect-square md:aspect-auto", url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600" },
  { id: 4, title: "Ritual", size: "col-span-1 md:col-span-1 md:row-span-1 aspect-square md:aspect-auto", url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=600" },
  { id: 5, title: "Modern", size: "col-span-1 md:col-span-2 md:row-span-1 aspect-square md:aspect-auto", url: "https://images.unsplash.com/photo-1593702295094-ada22550529e?auto=format&fit=crop&q=80&w=800" },
];

export default function BentoGrid() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [15, -15]), { stiffness: 100, damping: 30 });
  const skewY = useSpring(useTransform(scrollYProgress, [0, 1], [5, -5]), { stiffness: 100, damping: 30 });

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="perspective-2000 py-20">
      <motion.div 
        style={{ rotateX, skewY }}
        className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-8 w-full min-h-[120vh] p-4 md:p-8"
      >
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            whileHover={{ scale: 1.05, z: 50, rotateY: 5 }}
            onClick={scrollToBooking}
            className={`relative group overflow-hidden glass-bento-card cursor-pointer shadow-[0_50px_100px_rgba(0,0,0,0.5)] ${item.size}`}
          >
            <motion.img 
              src={item.url} 
              alt={item.title} 
              className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-110 transition-all duration-1000 scale-110 group-hover:scale-100" 
            />
            
            {/* Liquid Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Content Reveal */}
            <div className="absolute bottom-12 left-12 right-12 space-y-4">
              <h3 className="text-5xl font-serif text-white uppercase tracking-tighter leading-none translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                {item.title}
              </h3>
              <div className="w-0 group-hover:w-full h-[1px] bg-primary transition-all duration-1000 delay-100" />
              <p className="text-primary text-[8px] uppercase tracking-[1em] font-black opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-200">
                Book Now
              </p>
            </div>

            {/* Glowing Border Edge */}
            <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 transition-all duration-700 rounded-[3rem]" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
