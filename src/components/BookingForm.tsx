import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Service, Package, Booking } from '../types';
import { Calendar, Car, Sparkles, CheckCircle2, AlertTriangle, Coins, ShieldAlert, Sparkle } from 'lucide-react';

interface Props {
  services: Service[];
  packages: Package[];
  selectedServiceId?: string;
  selectedPackageId?: string;
  onSubmitBooking: (bookingData: any) => Promise<boolean>;
}

export default function BookingForm({
  services,
  packages,
  selectedServiceId = "",
  selectedPackageId = "",
  onSubmitBooking,
}: Props) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    serviceId: "",
    packageId: "",
    carMake: "",
    carModel: "",
    date: "",
    time: "09:00",
    notes: ""
  });

  const [activeTab, setActiveTab] = useState<'book' | 'quote'>('book');
  const [isCalculated, setIsCalculated] = useState(false);
  const [quoteDetails, setQuoteDetails] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Sync with parental selection changes (e.g. clicking "Book Service" cards above)
  useEffect(() => {
    if (selectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: selectedServiceId }));
      setIsCalculated(false);
    }
  }, [selectedServiceId]);

  useEffect(() => {
    if (selectedPackageId) {
      setFormData(prev => ({ ...prev, packageId: selectedPackageId }));
      setIsCalculated(false);
    }
  }, [selectedPackageId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setIsCalculated(false);
  };

  const getPriceAndEstimate = () => {
    const activeService = services.find(s => s.id === formData.serviceId);
    const activePkg = packages.find(p => p.id === formData.packageId);

    const basePrice = activeService ? activeService.price : 0;
    const pkgPrice = activePkg ? activePkg.price : 0;
    const subtotal = basePrice + pkgPrice;
    
    // Add 8.5% CA sales tax on high-end compounds
    const tax = Math.round(subtotal * 0.085);
    const environmentalFee = subtotal > 0 ? 25 : 0;
    const total = subtotal + tax + environmentalFee;

    // Estimate duration
    let duration = "TBD Upon Drop-off";
    if (activeService && activePkg) {
      duration = "24 - 36 Hours (Cure Required)";
    } else if (activeService) {
      duration = activeService.duration;
    } else if (activePkg) {
      duration = activePkg.duration;
    }

    return {
      subtotal,
      tax,
      environmentalFee,
      total,
      duration,
      serviceName: activeService ? activeService.name : "Classic Wash Prep",
      packageName: activePkg ? activePkg.name : "None",
      basePrice,
      pkgPrice
    };
  };

  const handleCalculateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.serviceId && !formData.packageId) {
      setErrorMessage("Please select at least one Service or package to run calculations.");
      return;
    }
    setErrorMessage("");
    const estimate = getPriceAndEstimate();
    setQuoteDetails(estimate);
    setIsCalculated(true);
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone) {
      setErrorMessage("Please complete all personal contact credentials.");
      return;
    }
    if (!formData.serviceId) {
      setErrorMessage("Please select an active Core Detailing Program.");
      return;
    }
    if (!formData.date) {
      setErrorMessage("Please select a target booking date.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    const activeService = services.find(s => s.id === formData.serviceId);
    const activePkg = packages.find(p => p.id === formData.packageId);

    const finalPayload = {
      ...formData,
      serviceName: activeService ? activeService.name : "Classic Detailing",
      packageName: activePkg ? activePkg.name : ""
    };

    try {
      const success = await onSubmitBooking(finalPayload);
      if (success) {
        setSubmitSuccess(true);
        setFormData({
          customerName: "",
          customerEmail: "",
          customerPhone: "",
          serviceId: "",
          packageId: "",
          carMake: "",
          carModel: "",
          date: "",
          time: "09:00",
          notes: ""
        });
      } else {
        setErrorMessage("Failed to coordinate booking on the server. Please try again.");
      }
    } catch (err) {
      setErrorMessage("Errors occurred during booking submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="book-section" className="py-24 bg-transparent border-b border-white/[0.06] relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" /> Detailing Concierge
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-4">
            Secure Your <span className="italic text-gradient font-light">Showing Spot</span>
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto sm:text-base font-sans font-light">
            Request your formal staging slot or run instant cost matrix estimates. Our client relations director will handle verification.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="max-w-md mx-auto grid grid-cols-2 p-1.5 rounded-lg bg-white/[0.02] border border-white/10 mb-12 shadow-inner backdrop-blur-md">
          <button
            onClick={() => { setActiveTab('book'); setIsCalculated(false); }}
            className={`py-2 rounded-md text-xs font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer ${
              activeTab === 'book'
                ? 'bg-amber-500 text-black font-semibold shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            1. Book Appointment
          </button>
          <button
            onClick={() => { setActiveTab('quote'); setIsCalculated(false); }}
            className={`py-2 rounded-md text-xs font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer ${
              activeTab === 'quote'
                ? 'bg-amber-500 text-black font-semibold shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            2. Get Instant Quote
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Main Interactive Form Block */}
          <div className="lg:col-span-7 bg-white/[0.03] p-8 rounded-2xl border border-white/10 shadow-xl backdrop-blur-xl">
            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/30 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/5">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-sans tracking-tight text-white font-medium">
                      Reservation Request Received
                    </h3>
                    <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
                      A confirmation has been logged inside our concierge queue. Check our mock email logs in the admin portal to view details.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-2.5 bg-neutral-900 text-amber-400 text-xs font-mono uppercase hover:bg-neutral-800 rounded-md transition-all border border-neutral-800"
                  >
                    Schedule Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={activeTab === 'book' ? handleBookSubmit : handleCalculateQuote}
                  className="space-y-6"
                >
                  {/* Contact section */}
                  <div className="space-y-4 text-left">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold flex items-center gap-2 border-b border-white/[0.08] pb-2">
                      <Car className="w-3.5 h-3.5" /> 1. Vehicle and Client Bio
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Owner's Full Name</label>
                        <input
                          type="text"
                          name="customerName"
                          required
                          placeholder="e.g., Sterling Vance"
                          value={formData.customerName}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none placeholder:text-neutral-500 font-sans font-light transition-all cursor-text"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Primary Contact Email</label>
                        <input
                          type="email"
                          name="customerEmail"
                          required
                          placeholder="svance@marques.com"
                          value={formData.customerEmail}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none placeholder:text-neutral-500 font-sans font-light transition-all cursor-text"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Phone (WhatsApp Linkable)</label>
                        <input
                          type="text"
                          name="customerPhone"
                          required
                          placeholder="+1 (555) 219-9111"
                          value={formData.customerPhone}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none placeholder:text-neutral-500 font-sans font-light transition-all cursor-text"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Car Make</label>
                        <input
                          type="text"
                          name="carMake"
                          required
                          placeholder="e.g., Porsche"
                          value={formData.carMake}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none placeholder:text-neutral-500 font-sans font-light transition-all cursor-text"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Car Model / Spec</label>
                        <input
                          type="text"
                          name="carModel"
                          required
                          placeholder="e.g., 911 GT3 RS"
                          value={formData.carModel}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none placeholder:text-neutral-500 font-sans font-light transition-all cursor-text"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Detailing selectors */}
                  <div className="space-y-4 pt-2 text-left">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold flex items-center gap-2 border-b border-white/[0.08] pb-2">
                      <Sparkles className="w-3.5 h-3.5" /> 2. Select Aesthetic Programs
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Detaling treatment</label>
                        <select
                          name="serviceId"
                          value={formData.serviceId}
                          onChange={handleChange}
                          className="w-full bg-neutral-950 border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none font-sans font-light cursor-pointer"
                        >
                          <option value="" className="bg-neutral-950 text-white">-- Choose Detailing Service --</option>
                          {services.map(s => (
                            <option key={s.id} value={s.id} className="bg-neutral-950 text-white">{s.name} (${s.price})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Defensive Package Addition (Optional)</label>
                        <select
                          name="packageId"
                          value={formData.packageId}
                          onChange={handleChange}
                          className="w-full bg-neutral-950 border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none font-sans font-light cursor-pointer"
                        >
                          <option value="" className="bg-neutral-950 text-white">-- No Extra Package --</option>
                          {packages.map(p => (
                            <option key={p.id} value={p.id} className="bg-neutral-950 text-white">{p.name} (+${p.price})</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Date and staging section */}
                  {activeTab === 'book' && (
                    <div className="space-y-4 pt-2 text-left">
                      <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold flex items-center gap-2 border-b border-white/[0.08] pb-2">
                        <Calendar className="w-3.5 h-3.5" /> 3. Target Date Staging
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Requested Date</label>
                          <input
                            type="date"
                            name="date"
                            required
                            min={new Date().toISOString().split("T")[0]}
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none font-sans font-light cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Target Time Hours</label>
                          <select
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full bg-neutral-950 border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none font-sans font-light cursor-pointer"
                          >
                            <option value="08:00" className="bg-neutral-950 text-white">08:00 AM (Early Intake)</option>
                            <option value="09:00" className="bg-neutral-950 text-white">09:00 AM</option>
                            <option value="11:00" className="bg-neutral-950 text-white">11:00 AM</option>
                            <option value="13:30" className="bg-neutral-950 text-white">01:30 PM</option>
                            <option value="15:00" className="bg-neutral-950 text-white">03:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1.5">Special Directives / Condition notes</label>
                        <textarea
                          name="notes"
                          rows={3}
                          placeholder="Detail some notes (e.g., water spot oxidation, alcantara stains, triple layer hood coatings required...)"
                          value={formData.notes}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/10 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-sm px-4 py-3 text-sm text-white focus:outline-none placeholder:text-neutral-600 font-sans font-light transition-all cursor-text"
                        />
                      </div>
                    </div>
                  )}

                  {/* Error response field */}
                  {errorMessage && (
                    <div className="p-4 bg-red-950/20 border border-red-900/50 rounded-lg flex items-center gap-3 text-red-400 text-xs font-mono">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-red-500 animate-pulse" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Button submittors */}
                  <div className="pt-2">
                    {activeTab === 'book' ? (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-sm bg-amber-500 hover:bg-white text-black font-mono font-bold uppercase text-xs tracking-widest transition-all duration-300 shadow-xl shadow-amber-500/10 hover:shadow-white/10 cursor-pointer"
                      >
                        {isSubmitting ? "Coordinating Queue..." : "Confirm Staging Reservation"}
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="w-full py-4 rounded-sm bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-mono font-bold uppercase text-xs tracking-widest transition-all duration-300 cursor-pointer"
                      >
                        Calculate Itemized Quote Matrix
                      </button>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Staging Summary Right Sidebar Card */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              {isCalculated && quoteDetails ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/[0.04] border-2 border-[#D4AF37]/50 p-6 rounded-2xl text-left space-y-5 shadow-2xl relative backdrop-blur-xl"
                >
                  <div className="absolute top-0 right-0 bg-amber-500/10 text-amber-500 border-b border-l border-white/10 px-3 py-1 rounded-bl-lg font-mono text-[9px] uppercase tracking-wider">
                    Showroom Estimate
                  </div>

                  <h3 className="text-xl font-serif text-white tracking-tight font-normal flex items-center gap-2">
                    <Coins className="w-5 h-5 text-[#D4AF37]" /> Quote Breakdown
                  </h3>

                  <div className="space-y-3.5 border-b border-white/[0.08] pb-4 text-xs font-mono text-neutral-300">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Service Base:</span>
                      <span>{quoteDetails.serviceName} (${quoteDetails.basePrice})</span>
                    </div>
                    {formData.packageId && (
                      <div className="flex justify-between">
                        <span className="text-neutral-400">Package:</span>
                        <span>{quoteDetails.packageName} (+${quoteDetails.pkgPrice})</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Environmental Fee:</span>
                      <span>${quoteDetails.environmentalFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Est. Luxury Tax (8.5%):</span>
                      <span>${quoteDetails.tax}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-baseline py-2">
                    <span className="text-xs font-mono uppercase text-[#D4AF37] font-semibold">Estimated Total:</span>
                    <span className="text-3xl font-serif text-white">${quoteDetails.total}</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs font-mono text-neutral-300 space-y-2">
                    <div className="flex items-center gap-2 text-amber-400 font-semibold uppercase text-[10px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Required Staging Time
                    </div>
                    <div>Cure Period: <span className="text-white font-semibold">{quoteDetails.duration}</span></div>
                    <p className="text-[10px] leading-relaxed text-neutral-400 pt-2 border-t border-white/[0.06]">
                      Pricing is indicative and may vary slightly based on paint layer depths or multi-point vehicle size coefficients.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('book');
                      setErrorMessage("");
                    }}
                    className="w-full py-3 rounded-sm bg-amber-500 text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md cursor-pointer"
                  >
                    Proceed to Booking Form
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white/[0.02] p-6 rounded-2xl border border-white/10 text-left space-y-6 backdrop-blur-xl shadow-lg"
                >
                  <div className="space-y-2">
                    <h3 className="text-lg font-serif font-normal text-white tracking-tight flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-amber-500" /> Booking Guarantee
                    </h3>
                    <p className="text-neutral-300 text-xs leading-relaxed font-sans font-light">
                      We limit appointments to a maximum of 2 vehicle intakes per calendar day to ensure our master visual engineers remain focused solely on delivering exquisite showroom quality, without rushing.
                    </p>
                  </div>

                  <hr className="border-white/[0.08]" />

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                      ★ Staging Instructions
                    </h4>
                    <ul className="space-y-3.5 text-xs text-neutral-300 font-mono">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        Please remove major personal belongings prior to intake.
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        Intake reports can take 15 to 30 minutes to capture.
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        We offer climate-protected storage if staging extends overnight.
                      </li>
                    </ul>
                  </div>

                  <hr className="border-white/[0.08]" />

                  <div className="p-4 bg-white/[0.02] rounded-xl border border-white/15 text-center">
                    <span className="text-[10px] font-mono text-[#D4AF37] block uppercase mb-1 font-semibold">Direct Detailing Hot-line</span>
                    <a href="tel:+18005555893" className="text-base font-serif font-normal text-white hover:text-amber-500 transition-colors">
                      +1 (800) 555-LUXE
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
