import { History, Camera, Package, Star, ChevronRight } from 'lucide-react';

export default function Vault() {
  return (
    <div className="min-h-screen bg-background">
      {/* Vault Header */}
      <div className="h-64 relative flex items-end p-12 border-b border-white/5">
         <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-0" />
         <div className="relative z-10">
           <h1 className="text-5xl font-serif">The Vault</h1>
           <p className="text-primary uppercase tracking-[0.4em] text-[10px] mt-4">Personal Style Archive • James Bond</p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Style History */}
        <div className="lg:col-span-2 space-y-12">
          <section className="space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h2 className="text-2xl font-serif flex items-center gap-3">
                <History className="text-primary" size={24} /> Style Timeline
              </h2>
              <button className="text-xs text-muted-foreground hover:text-white uppercase tracking-widest transition-colors">Export Record</button>
            </div>
            <div className="space-y-4">
              {[
                { date: "March 15, 2026", service: "The Royal Shave", barber: "Vincent Rossi", notes: "Skin fade, high taper. Used charcoal face mask." },
                { date: "Feb 20, 2026", service: "Executive Cut", barber: "Vincent Rossi", notes: "Classic side part. Matte clay finish." },
              ].map((item, i) => (
                <div key={i} className="p-8 glass rounded-2xl border border-white/5 group hover:border-primary/20 transition-all">
                  <div className="flex justify-between mb-4">
                    <div>
                      <div className="text-xl font-medium">{item.service}</div>
                      <div className="text-sm text-primary">{item.barber}</div>
                    </div>
                    <div className="text-sm text-muted-foreground">{item.date}</div>
                  </div>
                  <p className="text-sm text-muted-foreground italic">"{item.notes}"</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-serif flex items-center gap-3 border-b border-white/5 pb-4">
              <Camera className="text-primary" size={24} /> Visual Archive
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square glass rounded-xl overflow-hidden group relative">
                  <img 
                    src={`https://images.unsplash.com/photo-1512690118275-39a9c769fbc3?auto=format&fit=crop&q=80&w=300&h=300&sig=${i}`} 
                    alt="Past Cut" 
                    className="w-full h-auto aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <button className="p-3 glass rounded-full"><Star size={20} className="text-primary" /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Preferred Products */}
        <div className="space-y-12">
          <section className="space-y-6">
             <h2 className="text-2xl font-serif flex items-center gap-3 border-b border-white/5 pb-4">
                <Package className="text-primary" size={24} /> Essential Kit
             </h2>
             <div className="space-y-4">
               {[
                 { name: "Sandalwood Beard Oil", brand: "LUXURY CONCIERGE", price: "$45" },
                 { name: "Matte Clay Pomade", brand: "LUXURY CONCIERGE", price: "$35" },
                 { name: "Post-Shave Elixir", brand: "LUXURY CONCIERGE", price: "$55" },
               ].map((product, i) => (
                 <div key={i} className="p-4 glass rounded-xl border border-white/5 flex justify-between items-center group cursor-pointer hover:bg-white/5 transition-colors">
                   <div>
                     <div className="text-sm font-medium">{product.name}</div>
                     <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{product.brand}</div>
                   </div>
                   <div className="text-primary font-serif">{product.price}</div>
                 </div>
               ))}
               <button className="w-full py-4 border border-primary/20 text-primary text-[10px] uppercase tracking-[0.3em] font-bold rounded-xl hover:bg-primary/5 transition-colors">
                 Restock Essentials
               </button>
             </div>
          </section>

          <section className="p-8 glass gold-gradient rounded-3xl text-black">
             <h3 className="text-xl font-serif mb-2">Concierge Invitation</h3>
             <p className="text-xs mb-6 opacity-80 leading-relaxed">You have been selected for our early-access AI scheduling agent. Skip the terminal and book via voice or text.</p>
             <button className="w-full py-3 bg-black text-white text-[10px] uppercase tracking-widest font-bold rounded-full">Activate Now</button>
          </section>
        </div>
      </div>
    </div>
  );
}
