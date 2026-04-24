'use client';

import { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CinematicScissors = forwardRef(({ progress = 0 }, ref) => {
  const topBladeRef = useRef(null);
  const bottomBladeRef = useRef(null);

  useEffect(() => {
    // Scroll velocity based snip
    ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity());
        const snipAngle = Math.min(velocity / 80, 45); // More aggressive snip for "cutting" effect
        
        gsap.to(topBladeRef.current, {
          rotate: -snipAngle,
          duration: 0.1,
          overwrite: true
        });
        gsap.to(bottomBladeRef.current, {
          rotate: snipAngle,
          duration: 0.1,
          overwrite: true
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div 
      ref={ref}
      className="fixed top-1/2 right-12 -translate-y-1/2 z-[100] pointer-events-none w-48 h-48"
      style={{ filter: 'drop-shadow(0 0 50px rgba(212, 175, 55, 0.5))' }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        {/* Top Blade */}
        <g ref={topBladeRef} style={{ transformOrigin: '20px 50px' }}>
          <path
            d="M20,50 L95,15 C100,13 105,20 103,28 L95,50 Z"
            fill="#D4AF37"
            stroke="#C5A028"
            strokeWidth="0.5"
          />
          <circle cx="10" cy="50" r="14" fill="none" stroke="#D4AF37" strokeWidth="2" />
        </g>
        
        {/* Bottom Blade */}
        <g ref={bottomBladeRef} style={{ transformOrigin: '20px 50px' }}>
          <path
            d="M20,50 L95,85 C100,87 105,80 103,72 L95,50 Z"
            fill="#D4AF37"
            stroke="#C5A028"
            strokeWidth="0.5"
          />
          <circle cx="10" cy="50" r="14" fill="none" stroke="#D4AF37" strokeWidth="2" />
        </g>

        {/* Pivot Point */}
        <circle cx="20" cy="50" r="5" fill="#0A0A0A" stroke="#D4AF37" strokeWidth="1" />
      </svg>
      
      {/* Editorial Vertical "Stitch" Guide */}
      <div 
        className="absolute top-1/2 left-[20px] w-[2px] h-[300vh] bg-gradient-to-b from-primary via-primary/40 to-transparent -translate-y-full origin-top opacity-50 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
      />
    </div>
  );
});

CinematicScissors.displayName = 'CinematicScissors';

export default CinematicScissors;
