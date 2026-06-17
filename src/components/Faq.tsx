import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ } from '../types';
import { HelpCircle, ChevronDown, ChevronUp, Sparkle } from 'lucide-react';

interface Props {
  faqs: FAQ[];
}

export default function Faq({ faqs }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const toggleFaq = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  // Extract all categories dynamically plus standard 'All'
  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];

  const filteredFaqs = selectedCategory === "All"
    ? faqs
    : faqs.filter((f) => f.category === selectedCategory);

  return (
    <section id="faq" className="py-24 bg-transparent border-b border-white/[0.06] relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Client Dialogue
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Intellectual <span className="italic text-gradient font-light">Clarifications</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-base font-sans font-light">
            Frequently answered detailing questions. For detailed chemical sheets or dynamic package breakdowns, contact our concierge directly.
          </p>
        </div>

        {/* Dynamic Category Tabs Selector */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveId(null);
              }}
              className={`px-4.5 py-2 rounded-md text-[10px] font-mono uppercase tracking-widest hover:text-white transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-white/[0.03] text-neutral-305 border border-white/10 backdrop-blur-md'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.map((item) => {
            const isOpen = activeId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 backdrop-blur-xl ${
                  isOpen
                    ? 'bg-white/[0.05] border-[#D4AF37]/50 shadow-lg'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-lg text-white font-serif font-normal tracking-tight">
                    {item.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-neutral-300 text-xs sm:text-sm leading-relaxed border-t border-white/[0.08] pt-4 font-sans font-light">
                        {item.answer}
                        <div className="flex items-center gap-1.5 mt-4 text-[10px] uppercase font-mono text-amber-400">
                          <Sparkle className="w-3 h-3 text-amber-500" />
                          <span>Filed Under: {item.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
