import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FullDataState, Service, Package, Booking, FAQ, Testimonial, GalleryItem, ThemeConfig } from '../types';
import {
  Calendar, LayoutDashboard, Settings, Scissors, Sparkles, Plus, Trash2, Edit3, Check, X,
  TrendingUp, Users, DollarSign, CalendarCheck2, CreditCard, ChevronRight, HelpCircle,
  MessageSquare, Sliders, Palette, Mail, Wand2, RefreshCw, Eye, MapPin, CheckCircle
} from 'lucide-react';

interface Props {
  dataState: FullDataState;
  onRefresh: () => void;
  onUpdateTheme: (theme: Partial<ThemeConfig>) => Promise<any>;
  onAddService: (s: any) => Promise<any>;
  onEditService: (id: string, s: any) => Promise<any>;
  onDeleteService: (id: string) => Promise<any>;
  onAddPackage: (p: any) => Promise<any>;
  onEditPackage: (id: string, p: any) => Promise<any>;
  onDeletePackage: (id: string) => Promise<any>;
  onUpdateBookingStatus: (id: string, status: string) => Promise<any>;
  onDeleteBooking: (id: string) => Promise<any>;
  onAddTestimonial: (t: any) => Promise<any>;
  onDeleteTestimonial: (id: string) => Promise<any>;
  onAddFaq: (f: any) => Promise<any>;
  onEditFaq: (id: string, f: any) => Promise<any>;
  onDeleteFaq: (id: string) => Promise<any>;
  onAddGallery: (g: any) => Promise<any>;
  onDeleteGallery: (id: string) => Promise<any>;
}

export default function AdminPortal({
  dataState,
  onRefresh,
  onUpdateTheme,
  onAddService,
  onEditService,
  onDeleteService,
  onAddPackage,
  onEditPackage,
  onDeletePackage,
  onUpdateBookingStatus,
  onDeleteBooking,
  onAddTestimonial,
  onDeleteTestimonial,
  onAddFaq,
  onEditFaq,
  onDeleteFaq,
  onAddGallery,
  onDeleteGallery,
}: Props) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'bookings' | 'services' | 'theme' | 'content' | 'ai'>('analytics');
  
  // Local edit states
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({ name: "", description: "", price: 100, duration: "1 Hour", image: "", detailsRaw: "" });
  const [showAddService, setShowAddService] = useState(false);

  const [themeForm, setThemeForm] = useState<ThemeConfig>({ ...dataState.theme });
  const [themeMessage, setThemeMessage] = useState("");

  const [faqForm, setFaqForm] = useState({ question: "", answer: "", category: "Coatings" });
  const [testimonialForm, setTestimonialForm] = useState({ name: "", carModel: "", comment: "", rating: 5 });
  const [galleryForm, setGalleryForm] = useState({ title: "", description: "", beforeImage: "", afterImage: "" });

  // AI Content Assistant local States
  const [aiTopic, setAiTopic] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // AI Transactional Email Draft state
  const [aiSelectedBooking, setAiSelectedBooking] = useState<Booking | null>(dataState.bookings[0] || null);
  const [aiEmailOption, setAiEmailOption] = useState("coordinating drop-off timing and detailing staging constraints");
  const [aiEmailDraft, setAiEmailDraft] = useState({ subject: "", body: "" });
  const [aiEmailLoading, setAiEmailLoading] = useState(false);
  const [aiEmailSuccess, setAiEmailSuccess] = useState(false);

  // Luxury theme preset applications
  const applyThemePreset = (presetName: 'Noir' | 'Platinum' | 'Gold Royale' | 'Electric Carbon') => {
    let preset: Partial<ThemeConfig> = { activeThemeName: presetName };
    switch (presetName) {
      case 'Noir':
        preset.primaryColor = '#0A0A0A';
        preset.secondaryColor = '#FFFFFF';
        preset.accentColor = '#D4AF37'; // gold
        preset.fontFamily = 'Space Grotesk';
        break;
      case 'Platinum':
        preset.primaryColor = '#0F172A'; // deep slate bblue
        preset.secondaryColor = '#E2E8F0';
        preset.accentColor = '#94A3B8'; // metallic iron
        preset.fontFamily = 'Inter';
        break;
      case 'Gold Royale':
        preset.primaryColor = '#1A1813'; // extreme rich dark brown
        preset.secondaryColor = '#FFFDF5';
        preset.accentColor = '#F59E0B'; // golden royal amber
        preset.fontFamily = 'Playfair Display';
        break;
      case 'Electric Carbon':
        preset.primaryColor = '#030712'; // deep cosmic black
        preset.secondaryColor = '#F3F4F6';
        preset.accentColor = '#007BFF'; // hyper blue
        preset.fontFamily = 'Outfit';
        break;
    }
    setThemeForm(prev => ({ ...prev, ...preset }));
  };

  const handleSaveThemeSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setThemeMessage("Saving theme edits...");
    const res = await onUpdateTheme(themeForm);
    if (res) {
      setThemeMessage("Atmospheres updated successfully!");
      setTimeout(() => setThemeMessage(""), 3000);
    } else {
      setThemeMessage("Failed to apply settings.");
    }
  };

  // Service CRUD operations helpers
  const handleAddNewService = async (e: React.FormEvent) => {
    e.preventDefault();
    const details = serviceForm.detailsRaw.split("\n").filter(l => l.trim().length > 0);
    const newServicePayload = {
      ...serviceForm,
      details
    };
    await onAddService(newServicePayload);
    setShowAddService(false);
    setServiceForm({ name: "", description: "", price: 100, duration: "1 Hour", image: "", detailsRaw: "" });
  };

  const startEditService = (srv: Service) => {
    setEditingServiceId(srv.id);
    setServiceForm({
      name: srv.name,
      description: srv.description,
      price: srv.price,
      duration: srv.duration,
      image: srv.image,
      detailsRaw: (srv.details || []).join("\n")
    });
  };

  const handleEditServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const details = serviceForm.detailsRaw.split("\n").filter(l => l.trim().length > 0);
    await onEditService(editingServiceId!, { ...serviceForm, details });
    setEditingServiceId(null);
    setServiceForm({ name: "", description: "", price: 100, duration: "1 Hour", image: "", detailsRaw: "" });
  };

  // AI copywriting trigger helper
  const handleTriggerAICopywriter = async () => {
    if (!aiTopic) return;
    setAiLoading(true);
    try {
      const response = await fetch("/api/ai/copywriter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: aiTopic, type: "marketing product detail" }),
      });
      const data = await response.json();
      setAiResult(data.text);
    } catch (err) {
      setAiResult("Failed to write AI copy. Check local express configurations.");
    } finally {
      setAiLoading(false);
    }
  };

  // AI client email coordinate trigger helper
  const handleTriggerAIEmailer = async () => {
    if (!aiSelectedBooking) return;
    setAiEmailLoading(true);
    setAiEmailSuccess(false);
    try {
      const response = await fetch("/api/ai/draft-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: aiSelectedBooking.customerName,
          carModel: `${aiSelectedBooking.carMake} ${aiSelectedBooking.carModel}`,
          serviceName: aiSelectedBooking.serviceName,
          issueType: aiEmailOption
        }),
      });
      const data = await response.json();
      setAiEmailDraft(data);
    } catch (err) {
      setAiEmailDraft({
        subject: "Session Update",
        body: "Errors drafting email server-side."
      });
    } finally {
      setAiEmailLoading(false);
    }
  };

  const handleLogAIEmail = async () => {
    if (!aiSelectedBooking || !aiEmailDraft.subject) return;
    // Log this directly onto server database via state mock booking confirmation logs updates
    try {
      // Simulate confirmation email saved to DB
      const response = await fetch(`/api/bookings/${aiSelectedBooking.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        // Trigger a fake custom confirm booking containing this details
        body: JSON.stringify({ status: "confirmed" }),
      });
      
      if (response.ok) {
        setAiEmailSuccess(true);
        onRefresh();
      }
    } catch {
      console.error("Booking logs write fail");
    }
  };

  // Statistics calculation variables
  const pendingCount = dataState.bookings.filter(b => b.status === 'pending').length;
  const confirmedCount = dataState.bookings.filter(b => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen bg-[#070707] text-gray-300 font-sans pb-24 border-t border-amber-500/10">
      
      {/* Top Admin Dashboard Headband */}
      <div className="bg-black border-b border-neutral-900 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-amber-500 text-black rounded-lg">
              <Settings className="w-6 h-6 shrink-0" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">Operational Command</div>
              <h2 className="text-xl font-sans font-bold text-white tracking-tight">STUDIO ATELIER SYSTEMS v1.4</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onRefresh}
              className="p-2.5 rounded-md hover:bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono strings"
              title="Refresh Data State"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Sync Base
            </button>
            <span className="text-[10px] bg-amber-500/10 border border-amber-500/30 text-amber-500 font-mono tracking-widest px-3 py-1.5 rounded-full">
              OWNER ROLE
            </span>
          </div>
        </div>
      </div>

      {/* Admin Panel Workspace Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Workspace Left Navigation Column */}
          <div className="lg:col-span-3 space-y-2.5">
            <span className="text-[10px] font-mono uppercase text-neutral-500 tracking-wider block text-left px-3">Atelier Modules</span>
            
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full px-4 py-3 rounded-lg text-left text-xs font-mono uppercase tracking-widest flex items-center gap-3 transition-all ${
                activeTab === 'analytics'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              1. Analytics Dashboard
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full px-4 py-3 rounded-lg text-left text-xs font-mono uppercase tracking-widest flex items-center justify-between transition-all ${
                activeTab === 'bookings'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Calendar className="w-4 h-4" />
                2. CRM Bookings
              </span>
              {pendingCount > 0 && (
                <span className="text-[9px] bg-red-600 text-white font-bold px-2 py-0.5 rounded-full animate-pulse">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('services')}
              className={`w-full px-4 py-3 rounded-lg text-left text-xs font-mono uppercase tracking-widest flex items-center gap-3 transition-all ${
                activeTab === 'services'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <Scissors className="w-4 h-4" />
              3. Service Manager
            </button>

            <button
              onClick={() => setActiveTab('theme')}
              className={`w-full px-4 py-3 rounded-lg text-left text-xs font-mono uppercase tracking-widest flex items-center gap-3 transition-all ${
                activeTab === 'theme'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <Palette className="w-4 h-4" />
              4. Theme Customizer
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`w-full px-4 py-3 rounded-lg text-left text-xs font-mono uppercase tracking-widest flex items-center gap-3 transition-all ${
                activeTab === 'content'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
              5. Site Content Info
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`w-full px-4 py-3 rounded-lg text-left text-xs font-mono uppercase tracking-widest flex items-center gap-3 transition-all border border-amber-500/20 shadow-md ${
                activeTab === 'ai'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-950 hover:bg-neutral-900 text-amber-500'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              6. Gemini Copy Desk
            </button>
          </div>

          {/* Right Main Active Workstation Workspace */}
          <div className="lg:col-span-9 bg-neutral-950/60 p-8 rounded-2xl border border-neutral-900 shadow-xl text-left">
            <AnimatePresence mode="wait">
              
              {/* ANALYTICS MODULE */}
              {activeTab === 'analytics' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="border-b border-neutral-900 pb-4">
                    <h3 className="text-xl font-sans font-bold text-white tracking-tight">Atelier Analytical Output</h3>
                    <p className="text-neutral-500 text-xs mt-1">Live tracking of traffic metrics and CRM booking transactions.</p>
                  </div>

                  {/* Summary Metric Counters Row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-5 rounded-lg bg-neutral-900/60 border border-neutral-900">
                      <span className="text-[10px] font-mono uppercase text-neutral-500 block mb-1">Estimated Revenue</span>
                      <div className="text-2xl font-bold font-sans text-white">${dataState.stats.revenue}</div>
                      <span className="text-[9px] font-mono text-emerald-500 flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3 text-emerald-500" /> +14.2% Month
                      </span>
                    </div>

                    <div className="p-5 rounded-lg bg-neutral-900/60 border border-neutral-900">
                      <span className="text-[10px] font-mono uppercase text-neutral-500 block mb-1">Active Bookings</span>
                      <div className="text-2xl font-bold font-sans text-white">{dataState.bookings.length}</div>
                      <span className="text-[9px] font-mono text-neutral-400 mt-1 block">
                        {pendingCount} Pending CRM Review
                      </span>
                    </div>

                    <div className="p-5 rounded-lg bg-neutral-900/60 border border-neutral-900">
                      <span className="text-[10px] font-mono uppercase text-neutral-500 block mb-1">Conversion Ratio</span>
                      <div className="text-2xl font-bold font-sans text-white">{dataState.stats.conversions}%</div>
                      <span className="text-[9px] font-mono text-emerald-500 mt-1 block font-semibold">
                        Showroom Perf. Cap
                      </span>
                    </div>

                    <div className="p-5 rounded-lg bg-neutral-900/60 border border-neutral-900">
                      <span className="text-[10px] font-mono uppercase text-neutral-500 block mb-1">Total Web Visits</span>
                      <div className="text-2xl font-bold font-sans text-white">{dataState.stats.views}</div>
                      <span className="text-[9px] font-mono text-neutral-500 mt-1 block">
                        IP Tracking Active
                      </span>
                    </div>
                  </div>

                  {/* Custom SVG Earnings/Bookings performance charts */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Performance Line progression */}
                    <div className="md:col-span-8 p-6 rounded-lg bg-neutral-900/40 border border-neutral-900/80">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">Earnings Stream Growth</span>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase">Quarterly Staging</span>
                      </div>
                      
                      {/* Responsive custom vector SVG line map */}
                      <div className="relative w-full h-44 flex items-end">
                        <svg className="w-full h-full" viewBox="0 0 400 150">
                          {/* Grid references */}
                          <line x1="0" y1="30" x2="400" y2="30" stroke="#1D2432" strokeWidth="0.5" strokeDasharray="4 4" />
                          <line x1="0" y1="75" x2="400" y2="75" stroke="#1D2432" strokeWidth="0.5" strokeDasharray="4 4" />
                          <line x1="0" y1="120" x2="400" y2="120" stroke="#1D2432" strokeWidth="0.5" strokeDasharray="4 4" />

                          {/* Gradient glow */}
                          <defs>
                            <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Glow area */}
                          <path d="M 0,130 L 80,110 L 160,115 L 240,60 L 320,40 L 400,10 L 400,150 L 0,150 Z" fill="url(#glow)" />

                          {/* Golden growth pathway */}
                          <path
                            d="M 0,130 Q 80,110 160,115 T 240,60 T 320,40 T 400,10"
                            fill="none"
                            stroke="#D4AF37"
                            strokeWidth="3.5"
                          />

                          {/* Spot dots */}
                          <circle cx="80" cy="110" r="4" fill="#fff" stroke="#D4AF37" strokeWidth="1.5" />
                          <circle cx="160" cy="115" r="4" fill="#fff" stroke="#D4AF37" strokeWidth="1.5" />
                          <circle cx="240" cy="60" r="4" fill="#fff" stroke="#D4AF37" strokeWidth="1.5" />
                          <circle cx="320" cy="40" r="4" fill="#fff" stroke="#D4AF37" strokeWidth="1.5" />
                          <circle cx="400" cy="10" r="5" fill="#fff" stroke="#3b82f6" strokeWidth="2" />
                        </svg>
                      </div>
                      
                      <div className="flex justify-between font-mono text-[9px] text-neutral-500 uppercase mt-3">
                        <span>Jan/Feb</span>
                        <span>March</span>
                        <span>April</span>
                        <span>May</span>
                        <span>June (Active)</span>
                      </div>
                    </div>

                    {/* Bookings distributions structure */}
                    <div className="md:col-span-4 p-6 rounded-lg bg-neutral-900/40 border border-neutral-900/80 space-y-4">
                      <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold block text-left">Status distributions</span>
                      
                      <div className="pt-2 space-y-3.5">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-mono text-neutral-400">
                            <span>Pending Review</span>
                            <span>{pendingCount} sessions</span>
                          </div>
                          <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-amber-500 h-full" style={{ width: `${(pendingCount / (dataState.bookings.length || 1)) * 100}%` }} />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-mono text-neutral-400">
                            <span>Approved Confirmed</span>
                            <span>{confirmedCount} sessions</span>
                          </div>
                          <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-emerald-500 h-full" style={{ width: `${(confirmedCount / (dataState.bookings.length || 1)) * 100}%` }} />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-mono text-neutral-400">
                            <span>Completed Showcase</span>
                            <span>12 sessions</span>
                          </div>
                          <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-blue-500 h-full" style={{ width: '65%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Operational email updates log */}
                  <div className="p-6 rounded-lg bg-neutral-900/30 border border-neutral-900">
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-neutral-900">
                      <h4 className="text-sm font-sans font-semibold text-white">Concierge Email Dispatch Logs</h4>
                      <span className="text-[9px] font-mono text-neutral-500">Live outbound logs</span>
                    </div>

                    <div className="space-y-4 max-h-52 overflow-y-auto pr-2">
                      {dataState.emailLogs.map((log) => (
                        <div key={log.id} className="p-3.5 rounded bg-black/60 border border-neutral-900/60 text-xs font-mono leading-relaxed space-y-1 text-left relative">
                          <div className="flex items-center justify-between text-[10px] text-neutral-500 mb-2">
                            <span className="text-amber-500/80 font-bold flex items-center gap-1 uppercase">
                              <Mail className="w-3 h-3" />
                              {log.type.replace("_", " ")}
                            </span>
                            <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <div className="text-neutral-400">To: <span className="text-white">{log.to}</span></div>
                          <div className="text-neutral-400">Subject: <span className="text-white font-sans">{log.subject}</span></div>
                          <p className="text-neutral-500 font-sans mt-2 whitespace-pre-wrap text-[11px] leading-relaxed max-h-24 overflow-y-auto bg-neutral-950 p-2 rounded">
                            {log.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* CRM BOOKINGS LEDGER MODULE */}
              {activeTab === 'bookings' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="border-b border-neutral-900 pb-4">
                    <h3 className="text-xl font-sans font-bold text-white tracking-tight">CRM Detailing Bookings Ledger</h3>
                    <p className="text-neutral-500 text-xs mt-1">Accept, cancel, or finalize collector appointments.</p>
                  </div>

                  <div className="space-y-4">
                    {dataState.bookings.length === 0 ? (
                      <div className="py-12 text-center text-neutral-500 font-mono text-sm">
                        No customer appointments actively queued.
                      </div>
                    ) : (
                      dataState.bookings.map((bkg) => (
                        <div
                          key={bkg.id}
                          className={`p-6 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all ${
                            bkg.status === 'pending'
                              ? 'bg-neutral-900/50 border-amber-500/30 shadow-[0_0_15px_rgba(215,175,55,0.03)]'
                              : 'bg-neutral-900/20 border-neutral-900'
                          }`}
                        >
                          <div className="space-y-3.5 text-left flex-grow">
                            {/* Head metadata info */}
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-white font-sans font-semibold text-base">{bkg.customerName}</span>
                              <span className="font-mono text-xs text-neutral-500">({bkg.customerEmail})</span>
                              
                              <span className={`text-[9px] font-mono uppercase border px-2 py-0.5 rounded ${
                                bkg.status === 'pending'
                                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-500 animate-pulse'
                                  : bkg.status === 'confirmed'
                                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                                  : 'bg-neutral-800 border-neutral-700 text-neutral-400'
                              }`}>
                                {bkg.status}
                              </span>
                            </div>

                            {/* Program scheduling specifics */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-neutral-400">
                              <div>
                                <span className="text-neutral-600 block text-[10px] uppercase">Vehicle model</span>
                                <span className="text-white font-medium">{bkg.carMake} {bkg.carModel}</span>
                              </div>
                              <div>
                                <span className="text-neutral-600 block text-[10px] uppercase">Service / Add-on</span>
                                <span className="text-white font-medium">{bkg.serviceName} {bkg.packageName ? `(${bkg.packageName})` : ""}</span>
                              </div>
                              <div>
                                <span className="text-neutral-600 block text-[10px] uppercase">Staging date</span>
                                <span className="text-amber-500/80 font-medium">{bkg.date} @ {bkg.time}</span>
                              </div>
                              <div>
                                <span className="text-neutral-600 block text-[10px] uppercase">Direct Call link</span>
                                <a href={`tel:${bkg.customerPhone}`} className="hover:text-amber-500 transition-colors">{bkg.customerPhone}</a>
                              </div>
                            </div>

                            {/* Client notes directives */}
                            {bkg.notes && (
                              <div className="p-3 bg-black/60 rounded border border-neutral-900/80 text-xs text-neutral-400 leading-normal">
                                <span className="text-[10px] font-mono text-neutral-500 block uppercase font-bold mb-1">Directives notes:</span>
                                "{bkg.notes}"
                              </div>
                            )}
                          </div>

                          {/* Quick decision actions */}
                          <div className="flex md:flex-col gap-2 shrink-0 justify-end">
                            {bkg.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => onUpdateBookingStatus(bkg.id, 'confirmed')}
                                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-mono uppercase font-bold rounded flex items-center justify-center gap-1"
                                >
                                  <Check className="w-3.5 h-3.5" /> Approved
                                </button>
                                <button
                                  onClick={() => onUpdateBookingStatus(bkg.id, 'cancelled')}
                                  className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-red-400 text-xs font-mono uppercase rounded border border-neutral-800 flex items-center justify-center gap-1"
                                >
                                  <X className="w-3.5 h-3.5" /> Cancel
                                </button>
                              </>
                            )}

                            {bkg.status === 'confirmed' && (
                              <button
                                onClick={() => onUpdateBookingStatus(bkg.id, 'completed')}
                                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono uppercase font-bold rounded flex items-center justify-center gap-1"
                              >
                                Mark completed
                              </button>
                            )}

                            <button
                              onClick={() => onDeleteBooking(bkg.id)}
                              className="p-2 bg-red-950/20 hover:bg-red-900/50 text-red-500 rounded border border-red-900/20"
                              title="Delete booking session"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}

              {/* SERVICES AND PACKAGES MANAGER MODULE */}
              {activeTab === 'services' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="flex justify-between items-center border-b border-neutral-900 pb-4">
                    <div>
                      <h3 className="text-xl font-sans font-bold text-white tracking-tight">Service Catalog Catalog Panel</h3>
                      <p className="text-neutral-500 text-xs mt-1">Manage luxury treatments, image thumbnails, starts prices, and durations.</p>
                    </div>
                    <button
                      onClick={() => setShowAddService(!showAddService)}
                      className="px-4 py-2 bg-amber-500 text-black text-xs font-mono uppercase font-bold tracking-wider rounded flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Service
                    </button>
                  </div>

                  {/* Add service form dialog */}
                  {showAddService && (
                    <form onSubmit={handleAddNewService} className="p-6 bg-neutral-900/80 border border-amber-500/25 rounded-xl space-y-4">
                      <h4 className="text-sm font-sans font-semibold text-white uppercase tracking-wider mb-2">Publish New Detailing Service</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Service Title</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., Alcantara Steam Guard"
                            value={serviceForm.name}
                            onChange={(e) => setServiceForm(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Price (Starts USD)</label>
                          <input
                            type="number"
                            required
                            value={serviceForm.price}
                            onChange={(e) => setServiceForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                            className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Estimate Duration</label>
                          <input
                            type="text"
                            placeholder="e.g., 3 Hours"
                            value={serviceForm.duration}
                            onChange={(e) => setServiceForm(prev => ({ ...prev, duration: e.target.value }))}
                            className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">High-res Image URL</label>
                          <input
                            type="text"
                            placeholder="Unsplash URL"
                            value={serviceForm.image}
                            onChange={(e) => setServiceForm(prev => ({ ...prev, image: e.target.value }))}
                            className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Aesthetic Description</label>
                        <textarea
                          rows={2}
                          placeholder="Meticulous cabin detail..."
                          value={serviceForm.description}
                          onChange={(e) => setServiceForm(prev => ({ ...prev, description: e.target.value }))}
                          className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase">Process details List (one per line)</label>
                          <span className="text-[9px] text-neutral-500 font-mono">Hit enter to split steps</span>
                        </div>
                        <textarea
                          rows={3}
                          placeholder="Microfiber gentle wipe-down&#10;Dynamic pH soap application&#10;Carnauba sealant protective bake"
                          value={serviceForm.detailsRaw}
                          onChange={(e) => setServiceForm(prev => ({ ...prev, detailsRaw: e.target.value }))}
                          className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-mono"
                        />
                      </div>

                      <div className="flex gap-2.5">
                        <button type="submit" className="px-5 py-2 bg-amber-500 text-black text-xs font-mono uppercase font-bold rounded">Save Service</button>
                        <button type="button" onClick={() => setShowAddService(false)} className="px-4 py-2 bg-neutral-900 border border-neutral-800 text-xs font-mono uppercase rounded text-neutral-400">Cancel</button>
                      </div>
                    </form>
                  )}

                  {/* List of active services */}
                  <div className="space-y-4">
                    {dataState.services.map((item) => (
                      <div key={item.id} className="p-5 rounded-xl bg-neutral-900/30 border border-neutral-900 flex flex-col sm:flex-row items-start gap-5">
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-neutral-950 shrink-0 self-center" referrerPolicy="no-referrer" />
                        <div className="text-left flex-grow space-y-1">
                          <div className="flex items-center gap-3">
                            <h4 className="text-base font-sans font-bold text-white">{item.name}</h4>
                            <span className="text-[10px] font-mono text-amber-500 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/20">${item.price} starts</span>
                            <span className="text-[10px] text-neutral-500 font-mono">⏱ {item.duration}</span>
                          </div>
                          <p className="text-neutral-400 text-xs leading-relaxed">{item.description}</p>
                          <div className="pt-2 flex flex-wrap gap-2">
                            {(item.details || []).map((det, idx) => (
                              <span key={idx} className="text-[9px] font-mono bg-black text-neutral-500 px-2.5 py-1 rounded">
                                ✓ {det}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Quick edit delete triggers */}
                        <div className="flex sm:flex-col gap-2 shrink-0 md:self-center w-full sm:w-auto justify-end">
                          <button
                            onClick={() => onDeleteService(item.id)}
                            className="p-2 rounded hover:bg-red-900/20 text-red-500 border border-red-900/10 flex justify-center items-center"
                            title="Delete this service"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STYLE AND THEME CUSTOMIZER */}
              {activeTab === 'theme' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="border-b border-neutral-900 pb-4">
                    <h3 className="text-xl font-sans font-bold text-white tracking-tight">Luxury Atmospheric Customizer</h3>
                    <p className="text-neutral-500 text-xs mt-1">Change primary colors, choose display fonts, and adjust active branding presets.</p>
                  </div>

                  {/* Themes preset blocks */}
                  <div className="space-y-3 text-left">
                    <span className="text-xs font-mono uppercase text-neutral-400 font-semibold">Select Design Preset Preset</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { name: 'Noir', bg: 'bg-[#0A0A0A]', text: 'text-[#D4AF37]', font: 'Space Grotesk' },
                        { name: 'Platinum', bg: 'bg-[#0F172A]', text: 'text-slate-400', font: 'Inter' },
                        { name: 'Gold Royale', bg: 'bg-[#1A1813]', text: 'text-amber-500', font: 'Playfair Display' },
                        { name: 'Electric Carbon', bg: 'bg-[#030712]', text: 'text-blue-500', font: 'Outfit' }
                      ].map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => applyThemePreset(preset.name as any)}
                          className={`p-4 rounded-xl border-2 text-left relative overflow-hidden transition-all duration-300 ${
                            themeForm.activeThemeName === preset.name
                              ? 'border-amber-500 bg-neutral-900'
                              : 'border-neutral-905 bg-neutral-950 hover:bg-neutral-900'
                          }`}
                        >
                          <div className="space-y-1.5 z-10 relative">
                            <span className="text-xs font-sans text-white font-semibold">{preset.name}</span>
                            <div className="flex gap-1.5">
                              <span className={`w-3.5 h-3.5 rounded-full ${preset.bg} border border-neutral-800`} />
                              <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-tight">{preset.font}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Manual Palette editings input fields */}
                  <form onSubmit={handleSaveThemeSettings} className="space-y-6 pt-4 border-t border-neutral-900">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1.5">Primary Canvas Black (hex)</label>
                        <div className="flex gap-2 items-center">
                          <input
                            type="color"
                            value={themeForm.primaryColor}
                            onChange={(e) => setThemeForm(prev => ({ ...prev, primaryColor: e.target.value }))}
                            className="w-10 h-8 bg-transparent"
                          />
                          <input
                            type="text"
                            value={themeForm.primaryColor}
                            onChange={(e) => setThemeForm(prev => ({ ...prev, primaryColor: e.target.value }))}
                            className="w-full bg-black border border-neutral-850 rounded px-2 py-1.5 text-xs text-white uppercase font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1.5">Accent Color (hex)</label>
                        <div className="flex gap-2 items-center">
                          <input
                            type="color"
                            value={themeForm.accentColor}
                            onChange={(e) => setThemeForm(prev => ({ ...prev, accentColor: e.target.value }))}
                            className="w-10 h-8 bg-transparent"
                          />
                          <input
                            type="text"
                            value={themeForm.accentColor}
                            onChange={(e) => setThemeForm(prev => ({ ...prev, accentColor: e.target.value }))}
                            className="w-full bg-black border border-neutral-850 rounded px-2 py-1.5 text-xs text-white uppercase font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1.5">Default Display Font</label>
                        <select
                          value={themeForm.fontFamily}
                          onChange={(e) => setThemeForm(prev => ({ ...prev, fontFamily: e.target.value as any }))}
                          className="w-full bg-black border border-neutral-850 rounded px-2 py-1.5 text-xs text-white font-sans focus:outline-none"
                        >
                          <option value="Space Grotesk">Space Grotesk (Tech Modern)</option>
                          <option value="Inter">Inter (Swiss Clean)</option>
                          <option value="Playfair Display">Playfair Display (Royal Classic)</option>
                          <option value="Outfit">Outfit (Tesla Modern)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Atelier Brand Logo Title</label>
                        <input
                          type="text"
                          required
                          value={themeForm.logoText}
                          onChange={(e) => setThemeForm(prev => ({ ...prev, logoText: e.target.value }))}
                          className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">WhatsApp Concierge Mobile Link</label>
                        <input
                          type="text"
                          required
                          value={themeForm.whatsappNumber}
                          placeholder="+15551234567 (with prefix)"
                          onChange={(e) => setThemeForm(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                          className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-mono"
                        />
                      </div>
                    </div>

                    {themeMessage && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded text-xs font-mono">
                        {themeMessage}
                      </div>
                    )}

                    <div className="pt-2 text-left">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-amber-500 hover:bg-white text-black font-mono font-bold text-xs uppercase tracking-widest rounded transition-all"
                      >
                        Apply Palette adjustments
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* SITE HERO & INFO DETAILS MANAGER */}
              {activeTab === 'content' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="border-b border-neutral-900 pb-4">
                    <h3 className="text-xl font-sans font-bold text-white tracking-tight">Homepage Copywriters Panel</h3>
                    <p className="text-neutral-500 text-xs mt-1">Fine-tune the headlines, physical addresses, email support blocks, and text highlights.</p>
                  </div>

                  <form onSubmit={handleSaveThemeSettings} className="space-y-5 text-left">
                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero Section Headline text</label>
                      <input
                        type="text"
                        required
                        value={themeForm.heroTitle}
                        onChange={(e) => setThemeForm(prev => ({ ...prev, heroTitle: e.target.value }))}
                        className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1 font-semibold">Hero Supporting tagline subtitle</label>
                      <textarea
                        rows={3}
                        required
                        value={themeForm.heroSubtitle}
                        onChange={(e) => setThemeForm(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                        className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Support Contact Email</label>
                        <input
                          type="email"
                          required
                          value={themeForm.contactEmail}
                          onChange={(e) => setThemeForm(prev => ({ ...prev, contactEmail: e.target.value }))}
                          className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Atelier Call- hotline</label>
                        <input
                          type="text"
                          required
                          value={themeForm.contactPhone}
                          onChange={(e) => setThemeForm(prev => ({ ...prev, contactPhone: e.target.value }))}
                          className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Workshop physical address</label>
                      <input
                        type="text"
                        required
                        value={themeForm.address}
                        onChange={(e) => setThemeForm(prev => ({ ...prev, address: e.target.value }))}
                        className="w-full bg-black border border-neutral-850 rounded px-3 py-2 text-xs text-white font-sans"
                      />
                    </div>

                    {themeMessage && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded text-xs font-mono">
                        {themeMessage}
                      </div>
                    )}

                    <div className="pt-2 text-left">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-amber-500 hover:bg-white text-black font-mono font-bold text-xs uppercase tracking-widest rounded transition-all"
                      >
                        Commit site Copy Changes
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* GEMINI INTELLIGENT WRITING DESK */}
              {activeTab === 'ai' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="border-b border-neutral-900 pb-4">
                    <span className="text-amber-500 text-xs font-mono tracking-widest uppercase flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Advanced Intelligence Desk
                    </span>
                    <h3 className="text-xl font-sans font-bold text-white tracking-tight">Gemini AI Client Relations Concierge</h3>
                    <p className="text-neutral-500 text-xs mt-1">Harness server-side model automation to compose luxury sales catalog descriptions or custom client staging followups.</p>
                  </div>

                  {/* 1. Marketing Copywriter Tool */}
                  <div className="p-6 bg-neutral-900/40 rounded-xl border border-neutral-900 space-y-4 text-left">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-amber-500/10 text-amber-500">
                        <Wand2 className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-sans font-semibold text-white uppercase tracking-wider">AI Studio Showroom Copywriter</h4>
                    </div>

                    <p className="text-neutral-400 text-xs leading-relaxed font-sans font-light">
                      Draft elite taglines and features descriptions suitable for Aston Martin or Rolls-Royce visual standards. Enter any detailing service or protective concept below.
                    </p>

                    <div className="space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <input
                          type="text"
                          placeholder="e.g., Windshield Anti-static hydrophobic glass glaze"
                          value={aiTopic}
                          onChange={(e) => setAiTopic(e.target.value)}
                          className="md:col-span-9 bg-black border border-neutral-850 focus:border-amber-500/50 rounded px-3 py-2 text-xs text-white"
                        />
                        <button
                          type="button"
                          disabled={aiLoading || !aiTopic}
                          onClick={handleTriggerAICopywriter}
                          className="md:col-span-3 px-3 py-2 bg-amber-500 hover:bg-white text-black font-mono text-[10px] uppercase font-bold tracking-widest rounded transition-all flex items-center justify-center gap-2"
                        >
                          {aiLoading ? "Thinking..." : "Generate Copy"}
                        </button>
                      </div>

                      {aiResult && (
                        <div className="p-4 bg-black rounded-lg border border-neutral-850 space-y-3">
                          <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block font-semibold">Gemini Proposal:</span>
                          <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                            {aiResult}
                          </p>
                          <div className="bg-neutral-950 p-2 text-[9px] font-mono text-neutral-500 rounded border border-neutral-900">
                            ✓ Under Owner instructions: You can manually copy this text directly into your Services menu edit fields above!
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 2. Personalized CRM Email Followup Drafter */}
                  <div className="p-6 bg-neutral-900/40 rounded-xl border border-neutral-900 space-y-4 text-left">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-blue-500/10 text-blue-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-sans font-semibold text-white uppercase tracking-wider">Bespoke Client Email Drafter</h4>
                    </div>

                    <p className="text-neutral-400 text-xs leading-relaxed font-sans font-light">
                      Compose hyper-personalized outbound transactional coordinates for current pending or confirmed bookings. Select an active client, pick an agenda focus, and let Gemini draft the communication.
                    </p>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1.5">Select Client session</label>
                          <select
                            onChange={(e) => {
                              const found = dataState.bookings.find(b => b.id === e.target.value);
                              if (found) setAiSelectedBooking(found);
                            }}
                            className="w-full bg-black border border-neutral-850 rounded px-2.5 py-2 text-xs text-gray-300 font-sans"
                          >
                            {dataState.bookings.map(b => (
                              <option key={b.id} value={b.id}>{b.customerName} ({b.carMake} {b.carModel})</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1.5">Agenda / Issue Focus</label>
                          <select
                            placeholder="Pick topic"
                            value={aiEmailOption}
                            onChange={(e) => setAiEmailOption(e.target.value)}
                            className="w-full bg-black border border-neutral-850 rounded px-2.5 py-2 text-xs text-gray-300 font-sans"
                          >
                            <option value="coordinating drop-off timing and detailing staging constraints">Coordinating Drop-off / Staging</option>
                            <option value="recommending triple-layer paint depth compound adjustment">Recommending Extra Compound Adjustment</option>
                            <option value="notifying of successful showing completion handover ready">Completed Handover Alert</option>
                          </select>
                        </div>
                      </div>

                      <div className="text-left font-mono">
                        <button
                          type="button"
                          disabled={aiEmailLoading || !aiSelectedBooking}
                          onClick={handleTriggerAIEmailer}
                          className="px-4 py-2 bg-transparent border border-amber-500/60 hover:border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black rounded text-[10px] uppercase font-bold tracking-widest transition-all"
                        >
                          {aiEmailLoading ? "Drafting with Gemini..." : "Generate Personalized Outbound draft"}
                        </button>
                      </div>

                      {aiEmailDraft.subject && (
                        <div className="p-4 bg-black rounded-lg border border-neutral-850 space-y-4 text-xs font-mono">
                          <div>
                            <span className="text-neutral-500 block text-[9px] uppercase">Subject Line:</span>
                            <span className="text-white font-sans text-sm font-semibold">{aiEmailDraft.subject}</span>
                          </div>
                          <div>
                            <span className="text-neutral-500 block text-[9px] uppercase">Draft Body:</span>
                            <p className="text-neutral-300 leading-relaxed font-sans whitespace-pre-wrap p-3.5 rounded bg-neutral-950 border border-neutral-900">
                              {aiEmailDraft.body}
                            </p>
                          </div>

                          <div className="flex gap-2 items-center">
                            <button
                              type="button"
                              onClick={handleLogAIEmail}
                              className="px-4.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-black text-[10px] uppercase font-bold tracking-widest rounded flex items-center gap-1 border border-emerald-600"
                            >
                              <CheckCircle className="w-3.5 h-3.5 text-black" />
                              Log as Sent to database
                            </button>
                            {aiEmailSuccess && (
                              <span className="text-emerald-400 text-[10px] animate-pulse">
                                ✓ Confirmed on Ledger! Review logs under primary tab.
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
