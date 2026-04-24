'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessAnimation({ isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#D4AF37', '#F9E58B', '#FFFFFF'] });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#D4AF37', '#F9E58B', '#FFFFFF'] });
      }, 250);
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.5, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="text-center space-y-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full gold-gradient flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.4)]">
              <CheckCircle2 size={64} className="text-black" />
            </div>
            <div className="space-y-4">
              <h2 className="text-5xl font-serif">Service Confirmed</h2>
              <p className="text-primary uppercase tracking-[0.5em] text-xs font-bold">See you in the chair</p>
            </div>
            <button 
              onClick={onClose}
              className="px-12 py-4 glass border border-white/20 rounded-full text-[10px] uppercase tracking-widest hover:bg-white/5 transition-colors"
            >
              Return to Studio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
