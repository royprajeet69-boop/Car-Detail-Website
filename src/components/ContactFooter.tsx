import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Compass, Send, Sparkles, ChevronRight } from 'lucide-react';

interface Props {
  logoText: string;
  email: string;
  phone: string;
  address: string;
  whatsappNumber: string;
}

export default function ContactFooter({ logoText, email, phone, address, whatsappNumber }: Props) {
  const currentYear = new Date().getFullYear();

  // Create WhatsApp pre-filled text
  const waUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=Hello%20Luxe%20Detailing%20Studio%2C%20I%20would%20like%20to%20inquire%20about%20your%20detailing%20and%20ceramic%20coating%20programs%20for%20my%20luxury%20vehicle.`;

  return (
    <footer id="contact" className="bg-transparent text-neutral-300 font-sans relative overflow-hidden border-t border-white/[0.06] pt-24 pb-12 block">
      
      {/* Visual background lights representing detailing bay ceiling rings */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          
          {/* Brand Presentation */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className="text-xl font-serif italic tracking-[0.2em] font-normal text-white uppercase">
              {logoText}
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed font-light font-sans">
              We operate at the nexus of technical preservation and extreme visual aesthetics. Certified, insured, and deeply committed to the maintenance of premium automotive investments.
            </p>
            <div className="pt-2 flex gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-sm bg-emerald-950/10 hover:bg-[#D4AF37]/10 hover:text-white border border-emerald-900/40 hover:border-[#D4AF37]/40 text-emerald-400 text-xs font-mono uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.5} />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* Quick links list */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold mb-6 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#D4AF37]" /> Navigation menu
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400 font-sans font-light">
              <li>
                <a href="#why-us" className="hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" /> Why Our Studio
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" /> Programs & Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" /> Packages List
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" /> Transformations Gallery
                </a>
              </li>
              <li>
                <a href="#book-section" className="hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1 text-[#D4AF37] font-serif italic">
                  <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" /> Online Registration
                </a>
              </li>
            </ul>
          </div>

          {/* Dynamic interactive stylized dark GPS Location Map Block */}
          <div className="lg:col-span-5 text-left space-y-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" /> Physical Headquarters Location
            </h4>
            
            {/* Custom high-contrast vector GPS visual widget mock */}
            <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.01] backdrop-blur-md flex items-center justify-center p-4">
              {/* Fake grid lines */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-10 pointer-events-none">
                {[...Array(24)].map((_, i) => (
                  <div key={i} className="border-b border-r border-[#D4AF37]/20" />
                ))}
              </div>

              {/* Fake routes styled as glowing cyber pathways */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
                <path d="M 0,20 Q 150,80 300,50 T 600,120" fill="none" stroke="#D4AF37" strokeWidth="2" />
                <path d="M 50,0 Q 120,150 200,200 T 400,250" fill="none" stroke="#666" strokeWidth="1" />
                <path d="M 0,100 L 500,100" fill="none" stroke="#555" strokeWidth="1.5" strokeDasharray="4 4" />
              </svg>

              {/* Glowing active pinpoint */}
              <div className="relative z-10 flex flex-col items-center gap-1.5 bg-[#070707]/60 backdrop-blur-xl px-4 py-3 rounded-xl border border-white/10 max-w-xs text-center shadow-2xl animate-fade-in">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </div>
                <div className="text-[11px] font-mono font-semibold tracking-wide text-white uppercase">{logoText} HQ</div>
                <div className="text-[9px] text-neutral-300 leading-tight">{address}</div>
              </div>
            </div>

            {/* Direct contact references */}
            <div className="space-y-3.5 text-xs font-mono text-neutral-300">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.5} />
                <a href={`tel:${phone}`} className="hover:text-white transition-colors">{phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.5} />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Closing details and copy */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
          <div>© {currentYear} {logoText} Atelier. All rights reserved.</div>
          <div className="flex gap-4">
            <span className="text-neutral-500">Insurance ID: #LUX-91283</span>
            <span className="text-neutral-400">Privacy parameters</span>
            <span className="text-neutral-400">Terms of service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
