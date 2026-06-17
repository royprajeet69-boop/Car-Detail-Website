import React from 'react';
import { Award, Shield, DollarSign, Sparkles, Star, Sparkle } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: Award,
      title: "Certified Professional Technicians",
      description: "Our detailing engineers hold official brand-specific certifications. They undergo rigorous training mapping paint density metrics before operating a single machine buffer."
    },
    {
      icon: Shield,
      title: "Ultra-Premium Pure Chemicals",
      description: "We use strictly high-grade chemical systems sourced dynamically from Swiss, German, and Japanese labs. We never rely on standard bulk dilutions."
    },
    {
      icon: DollarSign,
      title: "Absolute Transparent Pricing",
      description: "No hidden environmental fees, surcharge offsets, or visual upselling. Everything is listed clearly from starting points down to the specific, agreed correction parameters."
    },
    {
      icon: Star,
      title: "Museum Satisfaction Guarantee",
      description: "If your finish is not flawless, we take it right back under the diagnostic LED light bars. We deliver absolute perfect showroom fidelity because we care deeply."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-transparent border-b border-white/[0.06] overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 mb-16">
          <div className="max-w-xl text-left">
            <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center gap-2 mb-3">
              <Sparkle className="w-3.5 h-3.5 animate-spin-slow text-[#D4AF37]" /> Obsidian Standards
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
              Obsessive Detailing Engineered for the <span className="italic text-gradient font-light">Discerning Owner</span>
            </h2>
          </div>
          <div className="max-w-md text-left">
            <p className="text-neutral-300 font-sans leading-relaxed text-sm sm:text-base">
              A luxury car detailing company is not measured simply by soap. It is defined by its grasp of optical physics, chemical cross-linking, and meticulous patience. That is why rare marques reside under our care.
            </p>
          </div>
        </div>

        {/* 2x2 Bento Grid Style Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {points.map((pt, idx) => {
            const IconComponent = pt.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4, borderColor: "rgba(212,175,55,0.4)" }}
                className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all duration-300 backdrop-blur-xl shadow-lg shadow-black/10"
              >
                {/* Decorative corner flash */}
                <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-transparent group-hover:border-[#D4AF37] transition-all duration-300" />
                
                <div className="flex flex-col sm:flex-row items-start gap-5 text-left">
                  <div className="p-3.5 rounded-lg bg-white/[0.04] border border-white/10 text-[#D4AF37] group-hover:text-black group-hover:bg-[#D4AF37] transition-all duration-300 shadow-md">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-serif font-normal text-white tracking-tight group-hover:text-[#D4AF37] transition-colors duration-300">
                      {pt.title}
                    </h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      {pt.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Bottom Banner for hundreds of customers */}
        <div className="mt-16 p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=80" alt="Customer Avatar" className="w-9 h-9 rounded-full border-2 border-white/10 object-cover" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=80" alt="Customer Avatar" className="w-9 h-9 rounded-full border-2 border-white/10 object-cover" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=80" alt="Customer Avatar" className="w-9 h-9 rounded-full border-2 border-white/10 object-cover" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">Loved by 450+ Collector Members</div>
              <div className="text-[11px] font-mono text-neutral-400">Active maintenance accounts in California</div>
            </div>
          </div>
          <div className="h-[1px] w-full md:w-[1px] md:h-10 bg-white/10" />
          <div className="font-mono text-xs text-neutral-300 tracking-wider">
            Average Detailing Rating: <span className="text-[#D4AF37] font-bold">4.98 / 5.0</span>
          </div>
        </div>
      </div>
    </section>
  );
}
