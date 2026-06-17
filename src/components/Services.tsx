import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';
import { Clock, Info, Check, Sparkles, Star, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  services: Service[];
  onBookService: (service: Service) => void;
}

export default function Services({ services, onBookService }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-24 bg-transparent border-b border-white/[0.06] relative">
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Detailing Menu
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Bespoke <span className="italic text-gradient font-light">Restorations & Protections</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-lg font-sans font-light">
            Choose from our specialized programs or combine custom services. Every vehicle is thoroughly assessed before booking.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                layout="position"
                className="flex flex-col h-full rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#D4AF37]/50 overflow-hidden group hover:bg-white/[0.05] transition-all duration-300 shadow-lg shadow-black/10 backdrop-blur-xl"
              >
                {/* Product Image Panel */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-80" />
                  
                  {/* Badge Row Overlay */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
                    <span className="bg-black/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded-md text-[10px] font-mono font-semibold text-[#D4AF37] tracking-wider flex items-center gap-1.5 uppercase shadow-md">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> Professional
                    </span>
                    <span className="bg-black/70 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-md text-[10px] font-mono text-neutral-300 flex items-center gap-1 shadow-md">
                      <Clock className="w-3 h-3 text-amber-500" /> {item.duration}
                    </span>
                  </div>

                  {/* Absolute price block */}
                  <div className="absolute bottom-4 left-4 text-left pointer-events-none">
                    <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider">Starts From</span>
                    <div className="text-3xl font-serif text-white tracking-tight">${item.price}</div>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-6 flex flex-col flex-grow text-left">
                  <h3 className="text-xl font-serif text-white mb-2 tracking-tight group-hover:text-[#D4AF37] transition-colors duration-300">
                    {item.name}
                  </h3>
                  
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-6 flex-grow font-sans font-light">
                    {item.description}
                  </p>

                  <div className="border-t border-white/[0.08] pt-4 mt-auto space-y-4">
                    {/* Expandable Technical List Toggle */}
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="w-full flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-amber-500" />
                        {isExpanded ? 'Hide Program details' : 'View Program details'}
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-amber-500" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                    </button>

                    {/* Detailed Features List */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden bg-white/[0.01] rounded-xl p-4 border border-white/10"
                        >
                          <ul className="space-y-2 text-xs font-mono text-neutral-300">
                            {item.details && item.details.length > 0 ? (
                              item.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                  <span>{detail}</span>
                                </li>
                              ))
                            ) : (
                              <li className="flex items-start gap-2">
                                <Check className="w-3.5 h-3.5 text-amber-500" />
                                Custom scope tailored upon vehicle inspection
                              </li>
                            )}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Book service trigger button */}
                    <button
                      onClick={() => onBookService(item)}
                      className="w-full py-2.5 rounded-sm text-center text-xs font-mono uppercase font-bold tracking-wider bg-transparent text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/50 hover:border-[#D4AF37] transition-all duration-300 shadow-sm cursor-pointer"
                    >
                      Book This Service
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
