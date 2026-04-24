'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

export default function ConciergeSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Good evening. I am your personal concierge. How may I assist you with your grooming experience today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, data]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Apologies, I am having trouble connecting to the concierge desk.' }]);
    }
  };

  return (
    <>
      {/* Trigger Button (Concierge FAB) */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-10 right-10 hidden md:flex items-center gap-4 px-6 py-4 rounded-full glass border border-primary/20 shadow-2xl hover:border-primary/60 transition-all z-50 group overflow-hidden"
      >
        <div className="absolute inset-0 gold-gradient opacity-0 group-hover:opacity-10 transition-opacity" />
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary group-hover:text-white transition-colors">Concierge</span>
        <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
          <Sparkles size={14} className="text-black group-hover:rotate-12 transition-transform" />
        </div>
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-background border-l border-white/10 z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-card/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                    <Sparkles size={20} className="text-black" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg leading-tight">Digital Concierge</h3>
                    <p className="text-[10px] text-primary uppercase tracking-widest">Elite Service Agent</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={i}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                      msg.role === 'user' 
                      ? 'bg-primary/20 border border-primary/20 text-white' 
                      : 'glass border border-white/10 text-muted-foreground'
                    }`}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-6 border-t border-white/10 bg-card/50">
                <div className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask the concierge..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-6 pr-12 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <button 
                    onClick={handleSend}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-primary hover:text-white transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
