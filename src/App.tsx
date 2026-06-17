import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FullDataState, Service, Package, ThemeConfig } from './types';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Pricing from './components/Pricing';
import BeforeAfterGallery from './components/BeforeAfterGallery';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Faq from './components/Faq';
import BookingForm from './components/BookingForm';
import ContactFooter from './components/ContactFooter';
import AdminPortal from './components/AdminPortal';
import { Sparkles, Settings, Globe, ShieldCheck, Mail, Clock, ShieldX, KeySquare } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'client' | 'admin'>('client');
  const [dataState, setDataState] = useState<FullDataState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // States to pass service/package choices dynamically from menu cards to booking scheduler
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [selectedPackageId, setSelectedPackageId] = useState<string>("");

  // Load database on mount
  const loadData = async () => {
    try {
      const response = await fetch("/api/data");
      if (response.ok) {
        const payload = await response.json();
        setDataState(payload);
      } else {
        console.error("Failed to load full data state.");
      }
    } catch (err) {
      console.error("Error communicating with full-stack endpoints:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading || !dataState) {
    return (
      <div className="min-h-screen bg-[#070707] flex flex-col items-center justify-center text-amber-500 font-mono space-y-4">
        <div className="w-10 h-10 border-4 border-t-amber-500 border-r-transparent border-b-amber-500 border-l-transparent rounded-full animate-spin" />
        <span className="text-xs uppercase tracking-widest animate-pulse">Initializing Showroom Client...</span>
      </div>
    );
  }

  const { services, packages, testimonials, faqs, gallery, bookings, theme, emailLogs, stats } = dataState;

  // Global Theme Injector Styles Tag
  // This reads owner settings live from server and applies accent colors and premium fonts on-the-fly!
  const themeStyles = `
    :root {
      --primary-color: ${theme.primaryColor || '#0A0A0A'};
      --secondary-color: ${theme.secondaryColor || '#FFFFFF'};
      --accent-color: ${theme.accentColor || '#D4AF37'};
    }
    body {
      background-color: var(--primary-color);
      color: #D1D5DB;
    }
    
    /* Global accents adapters */
    .theme-accent-text {
      color: var(--accent-color) !important;
    }
    .theme-accent-bg {
      background-color: var(--accent-color) !important;
    }
    .theme-accent-border {
      border-color: var(--accent-color) !important;
    }
    .theme-accent-shadow {
      box-shadow: 0 0 15px rgba(212,175,55,0.15) !important;
    }
  `;

  // Determine active font classes
  const fontClass = 
    theme.fontFamily === 'Space Grotesk' ? 'font-sans' : 
    theme.fontFamily === 'Playfair Display' ? 'font-serif' : 
    theme.fontFamily === 'Outfit' ? 'font-sans' : 'font-sans';

  // API Client updates executors
  const updateTheme = async (updatedTheme: Partial<ThemeConfig>) => {
    try {
      const response = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTheme),
      });
      if (response.ok) {
        const result = await response.json();
        setDataState(prev => prev ? ({ ...prev, theme: result.theme }) : null);
        return true;
      }
    } catch (err) {
      console.error("Theme save fail:", err);
    }
    return false;
  };

  const submitBooking = async (bookingData: any) => {
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      if (response.ok) {
        // Reload data to reflect stats and email dispatch logs updates immediately
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Booking post error:", err);
    }
    return false;
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("CRM edit booking error:", err);
    }
    return false;
  };

  const deleteBooking = async (id: string) => {
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("CRM remove booking fail:", err);
    }
    return false;
  };

  const addService = async (servicePayload: any) => {
    try {
      const response = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(servicePayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Service addition error:", err);
    }
    return false;
  };

  const editService = async (id: string, srvPayload: any) => {
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(srvPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Service edit fail:", err);
    }
    return false;
  };

  const deleteService = async (id: string) => {
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Service remove fail:", err);
    }
    return false;
  };

  const addPackage = async (pkgPayload: any) => {
    try {
      const response = await fetch("/api/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pkgPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Package add error:", err);
    }
    return false;
  };

  const editPackage = async (id: string, pkgPayload: any) => {
    try {
      const response = await fetch(`/api/packages/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pkgPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Package edit error:", err);
    }
    return false;
  };

  const deletePackage = async (id: string) => {
    try {
      const response = await fetch(`/api/packages/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Package delete error:", err);
    }
    return false;
  };

  const addTestimonial = async (tstPayload: any) => {
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tstPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Review save error:", err);
    }
    return false;
  };

  const deleteTestimonial = async (id: string) => {
    try {
      const response = await fetch(`/api/testimonials/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Review remove error:", err);
    }
    return false;
  };

  const addFaq = async (faqPayload: any) => {
    try {
      const response = await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(faqPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("FAQ post error:", err);
    }
    return false;
  };

  const editFaq = async (id: string, faqPayload: any) => {
    try {
      const response = await fetch(`/api/faqs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(faqPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("FAQ edit error:", err);
    }
    return false;
  };

  const deleteFaq = async (id: string) => {
    try {
      const response = await fetch(`/api/faqs/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("FAQ remove error:", err);
    }
    return false;
  };

  const addGallery = async (galPayload: any) => {
    try {
      const response = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(galPayload)
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Gallery add error:", err);
    }
    return false;
  };

  const deleteGallery = async (id: string) => {
    try {
      const response = await fetch(`/api/gallery/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        await loadData();
        return true;
      }
    } catch (err) {
      console.error("Gallery delete error:", err);
    }
    return false;
  };

  // Smooth scroll links trigger helpers
  const handleScrollToBooking = () => {
    document.getElementById('book-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (item: Service) => {
    setSelectedServiceId(item.id);
    handleScrollToBooking();
  };

  const handleSelectPackage = (pkg: Package) => {
    setSelectedPackageId(pkg.id);
    handleScrollToBooking();
  };

  return (
    <div className={`min-h-screen text-gray-300 antialiased ${fontClass} select-none`}>
      <style>{themeStyles}</style>

      {/* Top Floating Luxury Header Navigation */}
      <header className="fixed top-0 inset-x-0 h-20 bg-[#070707]/30 backdrop-blur-xl border-b border-white/[0.06] z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveView('client')}>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse inline-block shadow-[0_0_10px_#D4AF37]" />
            <h1 className="text-sm font-serif italic tracking-[0.2em] font-normal text-white uppercase select-none hover:text-amber-400 transition-colors">
              {theme.logoText || "LUXE DETAIL"}
            </h1>
          </div>

          {/* Nav list (clientside anchors) */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-widest uppercase">
            {activeView === 'client' ? (
              <>
                <a href="#why-us" className="text-neutral-400 hover:text-white transition-colors py-1 border-b border-transparent hover:border-amber-500/40">Why Studio</a>
                <a href="#services" className="text-neutral-400 hover:text-white transition-colors py-1 border-b border-transparent hover:border-amber-500/40">Services</a>
                <a href="#pricing" className="text-neutral-400 hover:text-white transition-colors py-1 border-b border-transparent hover:border-amber-500/40">Packages</a>
                <a href="#gallery" className="text-neutral-400 hover:text-white transition-colors py-1 border-b border-transparent hover:border-amber-500/40">Gallery</a>
                <a href="#faq" className="text-neutral-400 hover:text-white transition-colors py-1 border-b border-transparent hover:border-amber-500/40">Dialogue</a>
                <a href="#contact" className="text-neutral-400 hover:text-white transition-colors py-1 border-b border-transparent hover:border-amber-500/40">Location</a>
              </>
            ) : (
              <span className="text-amber-500 font-bold flex items-center gap-1.5 bg-amber-500/5 px-3 py-1 rounded border border-amber-500/20">
                <Settings className="w-3.5 h-3.5" /> Back-Office Workspace Active
              </span>
            )}
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            {activeView === 'client' ? (
              <>
                {/* Book direct */}
                <button
                  onClick={handleScrollToBooking}
                  className="hidden sm:inline-flex px-5 py-2 rounded-sm bg-amber-500 text-black text-[10px] font-mono font-bold uppercase tracking-widest hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
                >
                  Configure Staging
                </button>
                {/* Admin button switch */}
                <button
                  onClick={() => setActiveView('admin')}
                  className="p-2 rounded hover:bg-white/[0.05] border border-white/10 text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono strings"
                  title="Enter Owner command portal"
                >
                  <KeySquare className="w-3.5 h-3.5 text-amber-500" />
                  <span className="hidden lg:inline text-[10px] uppercase">Owner Portal</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setActiveView('client')}
                className="px-5 py-2.5 rounded bg-amber-500 text-black text-[10px] font-mono font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                Return to Live Site
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Screen Views Wrapper */}
      <div className="pt-20 relative overflow-hidden">
        {/* Glowing background shapes for frosted glass experience */}
        <div className="absolute top-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full frosted-glass-glow blur-[120px] pointer-events-none z-0" />
        <div className="absolute top-[35%] left-[-15%] w-[45vw] h-[45vw] rounded-full glow-blue blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-[65%] right-[-5%] w-[45vw] h-[45vw] rounded-full frosted-glass-glow blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[5%] left-[-5%] w-[40vw] h-[40vw] rounded-full glow-blue blur-[110px] pointer-events-none z-0" />

        <AnimatePresence mode="wait">
          {activeView === 'client' ? (
            <motion.div
              key="client-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Cinematic Introduction */}
              <Hero
                heroTitle={theme.heroTitle}
                heroSubtitle={theme.heroSubtitle}
                onBookClick={handleScrollToBooking}
                onQuoteClick={() => {
                  document.getElementById('book-section')?.scrollIntoView({ behavior: 'smooth' });
                  // Find first button time or click quote directly
                }}
                logoText={theme.logoText}
              />

              {/* Trust & Quality factors */}
              <WhyChooseUs />

              {/* Detailing restoration menu */}
              <Services
                services={services}
                onBookService={handleSelectService}
              />

              {/* Interactive reveal transformations */}
              <BeforeAfterGallery items={gallery} />

              {/* Care Packages comparison */}
              <Pricing
                packages={packages}
                onBookPackage={handleSelectPackage}
              />

              {/* The Chronological Staging Timeline */}
              <Process />

              {/* Collector Testimonials */}
              <Testimonials reviews={testimonials} />

              {/* Appointment coordinator & cost quote builder */}
              <BookingForm
                services={services}
                packages={packages}
                selectedServiceId={selectedServiceId}
                selectedPackageId={selectedPackageId}
                onSubmitBooking={submitBooking}
              />

              {/* FAQs Accordions */}
              <Faq faqs={faqs} />

              {/* physical locations & Contact signatures */}
              <ContactFooter
                logoText={theme.logoText}
                email={theme.contactEmail}
                phone={theme.contactPhone}
                address={theme.address}
                whatsappNumber={theme.whatsappNumber}
              />
            </motion.div>
          ) : (
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {/* Backoffice Operations Portal */}
              <AdminPortal
                dataState={dataState}
                onRefresh={loadData}
                onUpdateTheme={updateTheme}
                onAddService={addService}
                onEditService={editService}
                onDeleteService={deleteService}
                onAddPackage={addPackage}
                onEditPackage={editPackage}
                onDeletePackage={deletePackage}
                onUpdateBookingStatus={updateBookingStatus}
                onDeleteBooking={deleteBooking}
                onAddTestimonial={addTestimonial}
                onDeleteTestimonial={deleteTestimonial}
                onAddFaq={addFaq}
                onEditFaq={editFaq}
                onDeleteFaq={deleteFaq}
                onAddGallery={addGallery}
                onDeleteGallery={deleteGallery}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
