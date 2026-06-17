import React from 'react';
import { Sparkles, CalendarDays, ClipboardCheck, Compass, ZoomIn, Key } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: CalendarDays,
      num: "01",
      title: "Bespoke Consulting",
      desc: "Reserve your slot online. Together, we coordinate parameters, timeline limits, and custom client expectations."
    },
    {
      icon: ClipboardCheck,
      num: "02",
      title: "Micro-Inspection Mapping",
      desc: "Upon drop-off, our master technicians map pain thickness, clear coat conditions, and surface mineral flaws."
    },
    {
      icon: Compass,
      num: "03",
      title: "Obsessive Refinement",
      desc: "We perform multiple machine compounding, clay decontaminations, or multi-year ceramic overlays under strict isolated air criteria."
    },
    {
      icon: ZoomIn,
      num: "04",
      title: "Multi-point Quality Loop",
      desc: "We test water dispersion flow and review the vehicle panel-by-panel using custom 2000-lumen LED light arrays."
    },
    {
      icon: Key,
      num: "05",
      title: "Showroom Handover",
      desc: "Receive your vehicle in our premium handoff suite. Pristine, protected, and elevated back to visual state-of-the-art heights."
    }
  ];

  return (
    <section className="py-24 bg-transparent border-b border-white/[0.06] relative">
      <div className="absolute top-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Chronological Progression
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Our Flawless <span className="italic text-gradient font-light">Delivery Process</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-lg font-sans font-light">
            Every step is designed to minimize risk, guarantee transparency, and produce the pinnacle of automotive aesthetics.
          </p>
        </div>

        {/* Steps Loop Layout with responsive horizontal/vertical timeline indicators */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          {/* Connector Line (visible on desktop) */}
          <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-white/[0.08] -translate-y-1/2 hidden lg:block z-0 pointer-events-none" />

          {steps.map((st, idx) => {
            const IconComponent = st.icon;
            return (
              <div 
                key={idx} 
                className="flex flex-col items-center text-center group z-10 relative p-6 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-xl hover:border-[#D4AF37]/30 transition-all duration-300 shadow-md"
              >
                {/* Number bubble */}
                <div className="absolute top-2 right-4 font-mono text-[45px] text-white/[0.03] font-bold group-hover:text-amber-500/10 transition-colors pointer-events-none">
                  {st.num}
                </div>

                {/* Progress Icon circle */}
                <div className="w-14 h-14 rounded-full bg-white/[0.03] border border-white/10 text-[#D4AF37] group-hover:text-black group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] shadow-md flex items-center justify-center transition-all duration-300 mb-6 relative">
                  <IconComponent className="w-5 h-5" />
                  
                  {/* Small sequence marker */}
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-neutral-900 text-white border border-white/10 flex items-center justify-center font-mono text-[10px]">
                    {st.num}
                  </span>
                </div>

                <div className="space-y-2 px-1 text-center">
                  <h3 className="text-base font-serif text-white tracking-tight group-hover:text-[#D4AF37] transition-colors duration-300">
                    {st.title}
                  </h3>
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-sans font-light">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
