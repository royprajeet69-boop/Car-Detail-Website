import React from 'react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';
import { Star, MessageSquareQuote, ShieldCheck } from 'lucide-react';

interface Props {
  reviews: Testimonial[];
}

export default function Testimonials({ reviews }: Props) {
  return (
    <section id="testimonials" className="py-24 bg-transparent border-b border-white/[0.06] relative">
      <div className="absolute top-0 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#D4AF37]" /> Client Reviews
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Words From <span className="italic text-gradient font-light">Collector Members</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-lg font-sans font-light">
            We are proud to serve a community of meticulous automotive enthusiasts who trust us with their rare, historic, and luxury marques.
          </p>
        </div>

        {/* Testimonials grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <motion.div
              key={rev.id}
              whileHover={{ y: -4 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 shadow-lg shadow-black/10 backdrop-blur-xl flex flex-col justify-between text-left"
            >
              <div>
                {/* Five-star rating loops */}
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-neutral-750'
                      }`}
                    />
                  ))}
                </div>

                {/* Review comment */}
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed italic mb-6 font-serif">
                  "{rev.comment}"
                </p>
              </div>

              {/* Auther customer bio information */}
              <div className="flex items-center gap-4 pt-5 border-t border-white/[0.08]">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="text-sm font-sans font-semibold text-white flex items-center gap-1">
                    {rev.name}
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" title="Verified Owner" />
                  </h4>
                  <p className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest mt-0.5">
                    {rev.carModel}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
