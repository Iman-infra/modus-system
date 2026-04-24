'use client';

import { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import BookingTerminal from '@/components/BookingTerminal';
import Scene3D from '@/components/Scene3D';
import BentoGrid from '@/components/BentoGrid';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  // Advanced Parallax & Motion Values
  const yHero = useTransform(scrollYProgress, [0, 0.2], [0, -200]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  // Floating Collage Motion
  const collageY1 = useTransform(scrollYProgress, [0.1, 0.4], [200, -200]);
  const collageY2 = useTransform(scrollYProgress, [0.1, 0.4], [-100, 100]);
  const collageRotate = useTransform(scrollYProgress, [0.1, 0.4], [-5, 5]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Liquid Text Reveal
      gsap.from('.stylic-text', {
        y: 100,
        opacity: 0,
        skewY: 7,
        stagger: 0.2,
        duration: 1.5,
        ease: "power4.out"
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <main ref={containerRef} className="relative bg-[#050505] selection:bg-primary/30 selection:text-white overflow-x-hidden">
        <div className="film-grain" />
        
        {/* FIXED 3D SCISSORS BACKBONE */}
        <Scene3D />

        {/* SECTION 1: STYLIC HERO */}
        <section className="zero-gap flex flex-col items-center justify-center text-center px-4 relative z-10 overflow-hidden">
          <motion.div 
            style={{ y: yHero, opacity: opacityHero, scale: scaleHero }}
            className="space-y-12 mix-blend-difference"
          >
            <div className="overflow-hidden">
               <h1 className="stylic-text text-[12vw] font-serif leading-[0.8] uppercase tracking-tighter text-white">
                 <span className="block italic font-thin opacity-60">The Art of</span>
                 <span className="block text-primary font-black tracking-[-0.05em] drop-shadow-[0_0_30px_rgba(197,160,89,0.3)]">Absolute</span>
                 <span className="block italic font-thin opacity-80">Prestige</span>
               </h1>
            </div>
            
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 1, duration: 1.5 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" 
            />
            
            <p className="font-accent text-primary/60 text-[9px] uppercase tracking-[2.5em] font-black mt-8">
              Authorized protocol • 2026
            </p>
          </motion.div>
        </section>

        {/* SECTION 2: FLOATING MOTION COLLAGE (UPGRADED) */}
        <section className="zero-gap flex items-center justify-center relative z-10 px-6 md:px-24 overflow-hidden">
           <div className="grid grid-cols-1 md:grid-cols-12 w-full max-w-7xl gap-12 md:gap-20 items-center">
              <div className="col-span-1 md:col-span-6 relative h-[60vh] md:h-[80vh]">
                 <motion.div 
                   style={{ y: collageY1, rotate: collageRotate }}
                   className="absolute top-0 left-0 w-[80%] aspect-[3/4] glass-bento-card overflow-hidden shadow-2xl z-20"
                 >
                   <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale brightness-50" />
                 </motion.div>
                 
                 <motion.div 
                   style={{ y: collageY2, rotate: -collageRotate }}
                   className="absolute bottom-0 right-0 w-[70%] aspect-[3/4] glass-bento-card overflow-hidden shadow-2xl z-10 opacity-60"
                 >
                   <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale brightness-50" />
                 </motion.div>
              </div>
              
              <div className="col-span-1 md:col-span-6 space-y-8 md:space-y-16 mix-blend-difference text-center md:text-left mt-12 md:mt-0">
                 <div className="space-y-4">
                   <h2 className="text-6xl md:text-9xl font-serif uppercase tracking-tighter leading-[0.8]">
                     <span className="block italic font-thin text-white">Forging</span>
                     <span className="block text-primary font-black">Superior</span>
                     <span className="block text-white">Identity</span>
                   </h2>
                 </div>
                 <div className="w-48 h-[2px] bg-primary" />
                 <p className="text-muted-foreground text-3xl font-light leading-relaxed tracking-widest uppercase">
                   We transcend the standard cut. Our shears are instruments of transformation, dedicated to the man who demands absolute precision.
                 </p>
              </div>
           </div>
        </section>

        {/* SECTION 3: SERVICES (MOTION GRID - UPGRADED) */}
        <section className="zero-gap flex flex-col items-center justify-center px-12 relative z-[150] bg-[#020202]">
           <div className="w-full max-w-7xl space-y-24 relative z-[160]">
              <div className="flex justify-between items-end border-b border-primary/10 pb-12 mix-blend-difference">
                <h2 className="text-[10vw] font-serif uppercase tracking-tighter leading-none text-white">
                  The <span className="text-primary italic font-thin">Vault</span>
                </h2>
                <div className="text-right">
                  <p className="text-primary text-[10px] uppercase tracking-[1.2em] font-black">Authorized Selections</p>
                  <p className="text-muted-foreground text-[8px] uppercase tracking-[0.5em] mt-3 italic">Curated Excellence</p>
                </div>
              </div>
              <BentoGrid />
           </div>
        </section>

        {/* SECTION 4: BOOKING (THE FINAL DESTINATION) */}
        <section className="zero-gap flex flex-col items-center justify-center px-12 relative z-[200]" id="booking">
          <div className="w-full max-w-7xl flex flex-col items-center gap-24 relative z-[210]">
            <div className="text-center space-y-12 mix-blend-difference">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block px-12 py-4 glass-bento-card text-[10px] text-primary uppercase tracking-[2em] font-black"
              >
                Sync Authorization
              </motion.div>
              <h2 className="text-[14vw] font-serif tracking-tighter leading-none uppercase">Concierge</h2>
              <p className="text-muted-foreground uppercase tracking-[2.5em] text-[9px] font-black opacity-40">iman.aces.infra@gmail.com</p>
            </div>
            
            <BookingTerminal wide />
          </div>
        </section>

        <footer className="h-[60vh] flex flex-col items-center justify-center bg-[#030303] text-center relative border-t border-white/5 overflow-hidden">
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
             <div className="text-white font-serif text-[45vw] leading-none uppercase tracking-tighter select-none">PRESTIGE</div>
           </div>
           <div className="relative z-10 space-y-12">
             <div className="text-primary font-serif text-[10vw] uppercase tracking-tighter leading-none">Luxury Concierge</div>
             <div className="flex flex-col gap-4">
               <div className="text-[10px] text-muted-foreground uppercase tracking-[3em] font-black opacity-30">Authorized Protocol</div>
               <div className="text-[8px] text-primary/40 uppercase tracking-[1em] font-black">Registered 2026 • London • Milan • NYC</div>
             </div>
           </div>
        </footer>
      </main>
    </ReactLenis>
  );
}
