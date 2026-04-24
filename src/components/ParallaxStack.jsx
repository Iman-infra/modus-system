'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxStack({ images = [] }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      images.forEach((_, i) => {
        const isPortrait = images[i].type === 'portrait';
        if (isPortrait) {
          gsap.fromTo(`#model-${i}`, 
            { 
              y: 200,
              opacity: 0,
              scale: 0.8
            },
            {
              y: -200,
              opacity: 1,
              scale: 1,
              scrollTrigger: {
                trigger: `#model-${i}`,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              }
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [images]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      {images.map((img, i) => {
        const isPortrait = img.type === 'portrait';
        
        return (
          <div
            key={i}
            id={isPortrait ? `model-${i}` : undefined}
            className={`absolute ${img.className} z-50`}
          >
            <div className="relative group overflow-hidden">
              <img 
                src={img.url} 
                alt="Editorial Reveal" 
                className="w-full h-full object-cover grayscale brightness-100 contrast-125" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
