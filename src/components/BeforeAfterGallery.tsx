import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GalleryItem } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';

interface Props {
  items: GalleryItem[];
}

export default function BeforeAfterGallery({ items }: Props) {
  const [activeItem, setActiveItem] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage

  if (items.length === 0) return null;
  const currentItem = items[activeItem];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="gallery" className="py-24 border-b border-white/[0.06] bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Showroom Transformations
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Visual Evidence of <span className="italic text-gradient font-light">Perfection</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-lg font-sans font-light">
            Slide to inspect before/after results. We eliminate sub-surface clear coat defects to restore incredible gloss and depth.
          </p>
        </div>

        {/* Gallery Selector Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {items.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItem(index);
                setSliderPosition(50);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeItem === index
                  ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/20'
                  : 'bg-white/[0.03] text-neutral-300 hover:text-white border border-white/10 backdrop-blur-md'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 flex justify-center">
            <div className="relative w-full max-w-3xl aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-[0_0_50px_rgba(0,0,0,0.8)] select-none">
              {/* After Product Image (Base Layer) */}
              <img
                src={currentItem.afterImage}
                alt={`${currentItem.title} after repair`}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-md text-xs font-mono tracking-widest text-[#D4AF37] uppercase border border-white/10 pointer-events-none z-10">
                After: Showroom Gloss
              </div>

              {/* Before Product Image (Revealed Slider Overlay Layer) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={currentItem.beforeImage}
                  alt={`${currentItem.title} before restoration`}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%' }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-md text-xs font-mono tracking-widest text-red-400 uppercase border border-white/10 pointer-events-none z-10">
                  Before: Defected Paint
                </div>
              </div>

              {/* Separation Divider Handle Line */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-amber-500 cursor-ew-resize z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-amber-500 text-black shadow-lg shadow-amber-500/50 flex items-center justify-center border-2 border-black">
                  <div className="flex gap-1">
                    <span className="text-sm font-bold">&lsaquo;</span>
                    <span className="text-sm font-bold">&rsaquo;</span>
                  </div>
                </div>
              </div>

              {/* Invisible Slider Input Controller Range Overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className="text-2xl md:text-3xl tracking-tight text-white font-serif">
              {currentItem.title}
            </h3>
            <p className="text-neutral-300 leading-relaxed sm:text-base font-sans font-light">
              {currentItem.description}
            </p>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-lg shadow-black/10">
              <h4 className="text-xs font-mono tracking-widest uppercase text-amber-500 mb-3 flex items-center gap-2">
                Restorative Key Checkpoints
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-300 font-mono">
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Eradication of 80-95% of swirling & washing haze
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Crystal reflection & optical depth recovery
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Surface decontamination prior to protection
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span>Touch and drag the slider handle to inspect</span>
              <ArrowRight className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
