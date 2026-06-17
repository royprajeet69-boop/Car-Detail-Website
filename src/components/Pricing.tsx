import React from 'react';
import { motion } from 'motion/react';
import { Package } from '../types';
import { Sparkle, Check, Clock, CalendarDays } from 'lucide-react';

interface Props {
  packages: Package[];
  onBookPackage: (pkg: Package) => void;
}

export default function Pricing({ packages, onBookPackage }: Props) {
  return (
    <section id="pricing" className="py-24 bg-transparent border-b border-white/[0.06] relative">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkle className="w-3.5 h-3.5 text-[#D4AF37]" /> Curated Packages
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Luxury <span className="italic text-gradient font-light">Concierge Programs</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-lg font-sans font-light">
            Choose a complete protective program suited for your vehicle’s condition. Custom adjustments can be integrated upon arrival.
          </p>
        </div>

        {/* Curated Package Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -6, borderColor: pkg.popular ? "rgb(245, 158, 11)" : "rgba(212,175,55,0.4)" }}
              className={`flex flex-col p-8 rounded-2xl transition-all duration-300 relative overflow-hidden text-left backdrop-blur-xl ${
                pkg.popular
                  ? 'bg-white/[0.06] border-2 border-amber-500/80 shadow-[0_0_40px_rgba(212,175,55,0.12)]'
                  : 'bg-white/[0.02] border border-white/10 shadow-lg shadow-black/5'
              }`}
            >
              {/* Popular Star Tag Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-amber-500 text-black font-mono text-[9px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-lg flex items-center gap-1 shadow-md">
                  ★ Recommended Protection
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-serif text-white tracking-tight font-normal flex items-center gap-2">
                  {pkg.name}
                </h3>
                <p className="text-neutral-300 text-xs mt-2 leading-relaxed min-h-[40px] font-sans font-light">
                  {pkg.description}
                </p>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-1 my-4 pb-6 border-b border-white/[0.08]">
                <span className="text-[10px] font-mono uppercase text-[#D4AF37] font-semibold">starts at</span>
                <span className="text-5xl font-serif tracking-tight text-white">${pkg.price}</span>
                <span className="text-xs font-mono text-neutral-400 ml-1">USD</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-6 bg-white/[0.03] backdrop-blur-sm self-start px-3 py-1 rounded-md border border-white/10">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>Estimate duration: {pkg.duration}</span>
              </div>

              {/* Inclusions List */}
              <div className="space-y-3.5 flex-grow mb-8">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] flex items-center gap-1.5 font-bold mb-3">
                  ★ What is included
                </h4>
                <ul className="space-y-2.5">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300 leading-normal font-sans font-light">
                      <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onBookPackage(pkg)}
                className={`w-full py-3.5 rounded-sm text-center text-xs font-mono uppercase font-bold tracking-widest transition-all duration-300 flex items-center justify-center gap-2 border cursor-pointer ${
                  pkg.popular
                    ? 'bg-amber-500 text-black border-amber-500 hover:bg-white hover:text-black hover:border-white shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                    : 'bg-white/[0.03] text-white hover:bg-[#D4AF37] hover:text-black border-white/10 hover:border-[#D4AF37]'
                }`}
              >
                <CalendarDays className="w-4 h-4" />
                Select This Program
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
