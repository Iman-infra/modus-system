'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Scissors, Loader2, Calendar as CalendarIcon, ShieldCheck, Phone, User, Clock, ArrowLeft } from 'lucide-react';
import MagneticButton from './MagneticButton';
import SuccessAnimation from './SuccessAnimation';

const services = [
  { 
    id: 1, 
    name: "The Royal Shave", 
    price: "$75", 
    duration: "45 min", 
    description: "Hot towel, straight razor shave, and face massage.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600"
  },
  { 
    id: 2, 
    name: "Executive Cut", 
    price: "$60", 
    duration: "30 min", 
    description: "Precision haircut with styling and neck shave.",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=600"
  },
  { 
    id: 3, 
    name: "Beard Sculpture", 
    price: "$40", 
    duration: "20 min", 
    description: "Shaping, trimming, and conditioning with premium oils.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600"
  },
  { 
    id: 4, 
    name: "Skin Therapy", 
    price: "$90", 
    duration: "60 min", 
    description: "Deep cleansing facial treatment and revitalization.",
    image: "https://images.unsplash.com/photo-1593702295094-ada22550529e?auto=format&fit=crop&q=80&w=600"
  },
];

const baseTimeSlots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const generateDates = () => {
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push({
      full: d.toISOString().split('T')[0],
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      num: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' })
    });
  }
  return dates;
};

export default function BookingTerminal({ wide }) {
  const [step, setStep] = useState(1);
  const [isBooking, setIsBooking] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [form, setForm] = useState({
    service: null,
    date: new Date().toISOString().split('T')[0],
    time: null,
    name: "",
    phone: ""
  });

  const dates = generateDates();

  const handleFinalBook = async () => {
    setIsBooking(true);
    try {
      const res = await fetch('/api/calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: form.name, 
          service: form.service?.name,
          date: form.date,
          time: form.time,
          phone: form.phone
        }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setShowSuccess(true);
        // CLEAR FORM FIELDS ON SUCCESS
        setForm({
          service: null,
          date: new Date().toISOString().split('T')[0],
          time: null,
          name: "",
          phone: ""
        });
        setTimeout(() => setStep(1), 3000); // Reset to vault after animation
      } else {
        console.error(`DETAILED GOOGLE API ERROR: STATUS ${res.status}`, data);
        alert(`Booking Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Network Error: Failed to reach the server.");
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className={`w-full ${wide ? 'max-w-7xl' : 'max-w-4xl'} mx-auto relative px-4`}>
      <SuccessAnimation isVisible={showSuccess} onClose={() => setShowSuccess(false)} />

      <div className="glass-bento-card overflow-hidden shadow-[0_0_150px_rgba(0,0,0,0.8)] border border-white/5 relative bg-black/40">
        <div className="absolute top-0 left-0 h-1 bg-primary transition-all duration-1000 z-50" style={{ width: `${step * 50}%` }} />

        <div className="p-16 min-h-[850px] relative overflow-hidden flex flex-col">
          <AnimatePresence mode="wait" initial={false}>
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -500 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -500, filter: 'blur(40px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12 flex-1"
              >
                <div className="text-center space-y-4">
                  <h2 className="text-8xl font-serif tracking-tighter uppercase leading-none">
                    Selection <span className="text-primary italic">Vault</span>
                  </h2>
                </div>
                
                <div className="flex flex-col gap-6 max-w-5xl mx-auto">
                  {services.map((s, i) => (
                    <motion.button
                      key={s.id}
                      type="button"
                      layoutId={`service-card-${s.id}`}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => { setForm({ ...form, service: s }); setStep(2); }}
                      className="flex items-center gap-10 p-6 glass-bento-card rounded-[4rem] group transition-all duration-700 hover:scale-[1.02] border-white/5 hover:border-primary/40 relative z-20 pointer-events-auto overflow-hidden bg-white/[0.02]"
                    >
                      <motion.div layoutId={`service-image-${s.id}`} className="w-56 h-44 overflow-hidden rounded-[3.5rem] border border-white/5 shrink-0">
                        <img src={s.image} alt={s.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-125 group-hover:scale-100" />
                      </motion.div>

                      <div className="flex-1 text-left flex items-center justify-between pr-12">
                        <div className="space-y-4">
                           <motion.h3 layoutId={`service-name-${s.id}`} className="text-6xl font-serif tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">
                             {s.name}
                           </motion.h3>
                           <p className="text-[10px] text-muted-foreground uppercase tracking-[0.5em] font-black opacity-40 italic">
                             {s.duration} Protocol
                           </p>
                        </div>
                        
                        <div className="text-right">
                           <motion.div layoutId={`service-price-${s.id}`} className="text-7xl font-serif text-primary tracking-tighter leading-none">
                             {s.price}
                           </motion.div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 500, filter: 'blur(40px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 500 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-12 flex-1"
              >
                <div className="flex items-center justify-between px-10">
                   <button 
                    onClick={() => setStep(1)}
                    className="flex items-center gap-4 text-[12px] uppercase tracking-[1em] text-white/40 hover:text-primary transition-all font-black group"
                   >
                     <ArrowLeft size={32} className="group-hover:-translate-x-4 transition-transform duration-500" />
                     BACK
                   </button>
                   <div className="text-right">
                      <h3 className="text-8xl font-serif tracking-tighter uppercase text-white leading-none">
                        BOOKING
                      </h3>
                   </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                   {/* Left Summary */}
                   <div className="lg:col-span-5">
                      <motion.div 
                        layoutId={`service-card-${form.service?.id}`}
                        className="glass-bento-card rounded-[5rem] border-white/10 min-h-[500px] flex flex-col overflow-hidden relative shadow-2xl"
                      >
                         <motion.div layoutId={`service-image-${form.service?.id}`} className="absolute inset-0 z-0">
                            <img src={form.service?.image} className="w-full h-full object-cover grayscale brightness-[0.2]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                         </motion.div>
                         <div className="relative z-10 mt-auto p-20">
                            <motion.h2 layoutId={`service-name-${form.service?.id}`} className="text-8xl font-serif tracking-tighter uppercase text-white">
                              {form.service?.name}
                            </motion.h2>
                            <motion.div layoutId={`service-price-${form.service?.id}`} className="text-primary font-serif text-6xl tracking-tighter mt-4">{form.service?.price}</motion.div>
                         </div>
                      </motion.div>
                   </div>

                   {/* Right: SIMPLE UI INPUTS */}
                   <div className="lg:col-span-7 space-y-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-4">
                            <label className="text-[12px] uppercase tracking-[1em] text-primary/60 font-black ml-4">NAME</label>
                            <input 
                              type="text" 
                              placeholder="FULL NAME"
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              className="w-full bg-white/[0.03] backdrop-blur-[60px] border border-white/5 focus:border-primary/80 rounded-[3rem] py-14 px-10 text-white font-serif italic text-5xl placeholder:text-white/[0.02] transition-all outline-none text-center"
                            />
                         </div>
                         <div className="space-y-4">
                            <label className="text-[12px] uppercase tracking-[1em] text-primary/60 font-black ml-4">PHONE NO</label>
                            <input 
                              type="tel" 
                              placeholder="PHONE NO"
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              className="w-full bg-white/[0.03] backdrop-blur-[60px] border border-white/5 focus:border-primary/80 rounded-[3rem] py-14 px-10 text-white font-serif italic text-5xl placeholder:text-white/[0.02] transition-all outline-none text-center"
                            />
                         </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[12px] uppercase tracking-[1em] text-primary font-black ml-4 block">DATE</label>
                        <div className="flex justify-between gap-4 overflow-x-auto pb-4 scrollbar-hide">
                           {dates.map((d, i) => (
                             <button
                               key={i}
                               onClick={() => setForm({ ...form, date: d.full })}
                               className={`flex flex-col items-center justify-center min-w-[85px] aspect-[4/5] rounded-[2rem] border transition-all duration-700 ${
                                 form.date === d.full 
                                 ? 'bg-primary border-primary text-black scale-105 shadow-xl' 
                                 : 'bg-white/[0.02] border-white/10 text-white'
                               }`}
                             >
                               <span className="text-[9px] uppercase font-black mb-1">{d.day}</span>
                               <span className="text-4xl font-serif">{d.num}</span>
                               <span className="text-[8px] uppercase font-black">{d.month}</span>
                             </button>
                           ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[12px] uppercase tracking-[1em] text-primary font-black ml-4 block">HOUR</label>
                        <div className="grid grid-cols-4 gap-4">
                           {baseTimeSlots.map((t, i) => (
                             <button
                               key={i}
                               onClick={() => setForm({ ...form, time: t })}
                               className={`py-10 rounded-full border text-[11px] font-black tracking-widest transition-all duration-700 ${
                                 form.time === t 
                                 ? 'bg-primary border-primary text-black' 
                                 : 'bg-white/[0.02] border-white/5 text-white'
                               }`}
                             >
                               {t}
                             </button>
                           ))}
                        </div>
                      </div>

                      <MagneticButton className="w-full mt-8">
                        <button 
                          disabled={!form.name || !form.phone || !form.time || isBooking}
                          onClick={handleFinalBook}
                          className="w-full py-24 gold-metallic text-black font-black rounded-full tracking-[2em] uppercase text-4xl shadow-2xl transition-all hover:scale-[1.05] disabled:opacity-20 flex items-center justify-center gap-16"
                        >
                          {isBooking ? <Loader2 className="animate-spin" size={64} /> : "BOOK"}
                        </button>
                      </MagneticButton>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
