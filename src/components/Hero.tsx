import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Sparkles, ChevronDown, Award } from 'lucide-react';

interface Props {
  heroTitle: string;
  heroSubtitle: string;
  onBookClick: () => void;
  onQuoteClick: () => void;
  logoText: string;
}

export default function Hero({ heroTitle, heroSubtitle, onBookClick, onQuoteClick, logoText }: Props) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-[#050505] overflow-hidden pt-16">
      {/* Cinematic Luxury Car Blurred Hero Silhouette Backdrop */}
      <div 
        className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-40 scale-105 transform origin-center transition-all duration-1000"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=90&w=1925')`,
          filter: 'brightness(0.35) contrast(1.1) saturate(0.85) blur(1px)'
        }}
        referrerPolicy="no-referrer"
      />

      {/* Modern gradient light-strip overlay to resemble a high-end detailing workshop glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />

      {/* Decorative vertical golden visual strip or premium neon lines */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-amber-500/0 via-amber-500/10 to-amber-500/0 hidden md:block" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-16">
        {/* Elite Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-8 shadow-lg shadow-black/25"
        >
          <Award className="w-4 h-4 text-amber-500" />
          <span>The Atelier for Rare Marques</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping inline-block shadow-[0_0_8px_#D4AF37]" />
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-white mb-6 leading-tight select-none max-w-4xl mx-auto"
        >
          <span className="text-gradient font-light italic">Your Car Deserves...</span>
          <br />
          <span className="text-white hover:text-amber-400 transition-colors duration-500 font-bold block mt-2">Perfection.</span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-neutral-300 max-w-2xl mx-auto text-sm sm:text-lg font-sans font-light tracking-wide leading-relaxed mb-10"
        >
          {heroSubtitle}
        </motion.p>

        {/* Action Group Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 rounded-sm text-xs font-mono tracking-widest uppercase font-bold bg-[#D4AF37] text-black hover:brightness-110 hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-all duration-300 transform hover:scale-[1.01] flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Book Detailing
          </button>
          
          <button
            onClick={onQuoteClick}
            className="w-full sm:w-auto px-8 py-4 rounded-sm text-xs font-mono tracking-widest uppercase font-bold bg-white/[0.04] border border-white/10 backdrop-blur-md text-white hover:bg-white/[0.08] hover:border-[#D4AF37]/50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Get Instant Quote
          </button>
        </motion.div>

        {/* Key Features Quick Look */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 pt-8 border-t border-white/[0.08] max-w-3xl mx-auto grid grid-cols-3 gap-4"
        >
          <div className="text-center p-3 rounded-lg bg-white/[0.01]">
            <h3 className="text-base sm:text-xl font-semibold font-sans text-white">100%</h3>
            <p className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider mt-1">Satisfaction Guarantee</p>
          </div>
          <div className="text-center border-x border-white/[0.08] px-2 p-3 bg-white/[0.01]">
            <h3 className="text-base sm:text-xl font-semibold font-sans text-white">5-Star</h3>
            <p className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider mt-1">Certified Master Finish</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-white/[0.01]">
            <h3 className="text-base sm:text-xl font-semibold font-sans text-white">5-Year</h3>
            <p className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider mt-1">Multi-layer Ceramics</p>
          </div>
        </motion.div>

        {/* Pulse Scrolling Arrow indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100"
          onClick={() => {
            document.getElementById('why-us')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">Explore Perfection</span>
          <ChevronDown className="w-4 h-4 text-amber-500" />
        </motion.div>
      </div>
    </section>
  );
}
