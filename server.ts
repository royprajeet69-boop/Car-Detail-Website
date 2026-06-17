import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

const DB_PATH = path.join(process.cwd(), "src", "db.json");

// Helper to read database state
function readDb() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf-8");
      return JSON.parse(raw);
    }
  } catch (error) {
    console.error("Error reading db.json, falling back to basic data:", error);
  }
  return null;
}

// Helper to write database state
function writeDb(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing to db.json:", error);
    return false;
  }
}

// Lazy load Google Gen AI SDK
let aiClient: GoogleGenAI | null = null;
function getAi() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// ==========================================
// API ROUTES FIRST
// ==========================================

// Get all application state
app.get("/api/data", (req, res) => {
  const db = readDb();
  if (!db) {
    return res.status(500).json({ error: "Failed to load database state." });
  }
  res.json(db);
});

// Update theme / branding config
app.put("/api/theme", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Failed to parse database." });

  db.theme = { ...db.theme, ...req.body };
  writeDb(db);
  res.json({ message: "Theme and branding updated successfully.", theme: db.theme });
});

// Services management
app.post("/api/services", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Failed to load database." });

  const newService = {
    id: "ser_" + Math.random().toString(36).substring(2, 7),
    name: req.body.name || "Untitled Service",
    description: req.body.description || "",
    price: Number(req.body.price) || 0,
    duration: req.body.duration || "1 Hour",
    image: req.body.image || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800",
    slug: (req.body.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    details: req.body.details || [],
  };

  db.services.push(newService);
  writeDb(db);
  res.status(201).json(newService);
});

app.put("/api/services/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const idx = db.services.findIndex((s: any) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Service not found." });

  db.services[idx] = {
    ...db.services[idx],
    name: req.body.name ?? db.services[idx].name,
    description: req.body.description ?? db.services[idx].description,
    price: req.body.price !== undefined ? Number(req.body.price) : db.services[idx].price,
    duration: req.body.duration ?? db.services[idx].duration,
    image: req.body.image ?? db.services[idx].image,
    details: req.body.details ?? db.services[idx].details,
  };
  writeDb(db);
  res.json(db.services[idx]);
});

app.delete("/api/services/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  db.services = db.services.filter((s: any) => s.id !== req.params.id);
  writeDb(db);
  res.json({ message: "Service deleted successfully." });
});

// Packages management
app.post("/api/packages", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Failed to load database." });

  const newPkg = {
    id: "pkg_" + Math.random().toString(36).substring(2, 7),
    name: req.body.name || "Untitled Package",
    description: req.body.description || "",
    price: Number(req.body.price) || 0,
    duration: req.body.duration || "1 Hour",
    features: req.body.features || [],
    popular: req.body.popular || false,
  };

  if (newPkg.popular) {
    // secure singular popular setting
    db.packages.forEach((p: any) => (p.popular = false));
  }

  db.packages.push(newPkg);
  writeDb(db);
  res.status(201).json(newPkg);
});

app.put("/api/packages/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const idx = db.packages.findIndex((p: any) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Package not found." });

  if (req.body.popular) {
    db.packages.forEach((pkg: any) => (pkg.popular = false));
  }

  db.packages[idx] = {
    ...db.packages[idx],
    name: req.body.name ?? db.packages[idx].name,
    description: req.body.description ?? db.packages[idx].description,
    price: req.body.price !== undefined ? Number(req.body.price) : db.packages[idx].price,
    duration: req.body.duration ?? db.packages[idx].duration,
    features: req.body.features ?? db.packages[idx].features,
    popular: req.body.popular ?? db.packages[idx].popular,
  };

  writeDb(db);
  res.json(db.packages[idx]);
});

app.delete("/api/packages/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  db.packages = db.packages.filter((p: any) => p.id !== req.params.id);
  writeDb(db);
  res.json({ message: "Package deleted successfully." });
});

// Bookings / CRM management
app.post("/api/bookings", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const newBooking = {
    id: "bkg_" + Math.random().toString(36).substring(2, 7),
    customerName: req.body.customerName || "Walk In",
    customerEmail: req.body.customerEmail || "none@luxedetail.com",
    customerPhone: req.body.customerPhone || "",
    serviceId: req.body.serviceId || "",
    packageId: req.body.packageId || "",
    serviceName: req.body.serviceName || "Core Detailing",
    packageName: req.body.packageName || "",
    date: req.body.date || new Date().toISOString().split("T")[0],
    time: req.body.time || "09:00",
    carMake: req.body.carMake || "",
    carModel: req.body.carModel || "",
    notes: req.body.notes || "",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  // Append new booking
  db.bookings.push(newBooking);

  // Generate Email Log
  const emailLog = {
    id: "eml_" + Math.random().toString(36).substring(2, 7),
    to: newBooking.customerEmail,
    subject: `Booking Request Received - ${db.theme.logoText}`,
    body: `Dear ${newBooking.customerName},\n\nThank you for choosing ${db.theme.logoText}. We are pleased to acknowledge receipt of your detailing reservation scheduled for ${newBooking.date} at ${newBooking.time}.\n\nVehicle: ${newBooking.carMake} ${newBooking.carModel}\nRequested: ${newBooking.serviceName} ${newBooking.packageName ? `(${newBooking.packageName})` : ""}\n\nOur service manager will review this request and provide a follow-up confirmation details within 12 hours.\n\nWarm regards,\nThe Concierge at ${db.theme.logoText}`,
    timestamp: new Date().toISOString(),
    type: "booking_created" as const,
  };
  db.emailLogs.unshift(emailLog);

  // Update CRM Statistics
  db.stats.bookingsCount += 1;
  // Estimate revenue from bookings
  const sPrice = db.services.find((s: any) => s.id === newBooking.serviceId)?.price || 0;
  const pPrice = db.packages.find((p: any) => p.id === newBooking.packageId)?.price || 0;
  db.stats.revenue += (sPrice || pPrice || 150);

  writeDb(db);
  res.status(201).json({ booking: newBooking, emailLog });
});

app.put("/api/bookings/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const idx = db.bookings.findIndex((b: any) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Booking session not found." });

  const oldStatus = db.bookings[idx].status;
  const newStatus = req.body.status;
  db.bookings[idx].status = newStatus;

  // Synthesize custom status update emails
  if (newStatus !== oldStatus) {
    let emailSubject = "";
    let emailBody = "";
    let emailType: any = "custom";

    if (newStatus === "confirmed") {
      emailSubject = `Booking Confirmed - ${db.theme.logoText}`;
      emailBody = `Dear ${db.bookings[idx].customerName},\n\nWe have approved and verified your professional reservation for ${db.bookings[idx].date} at ${db.bookings[idx].time}.\n\nVehicle Refined Details:\n- Car: ${db.bookings[idx].carMake} ${db.bookings[idx].carModel}\n- Session: ${db.bookings[idx].serviceName}\n\nWe look forward to delivering a flawless showroom outcome.\n\nRefined regards,\nThe Concierge at ${db.theme.logoText}`;
      emailType = "booking_confirmed";
    } else if (newStatus === "cancelled") {
      emailSubject = `Booking Notice - ${db.theme.logoText}`;
      emailBody = `Dear ${db.bookings[idx].customerName},\n\nWe are touching base to confirm that your booking request for ${db.bookings[idx].date} is formally cancelled.\n\nIf this is in error or you wish to reschedule, pleaes do not hesitate to contact our customer relations concierge.\n\nBest regards,\n${db.theme.logoText} Team`;
      emailType = "booking_cancelled";
    }

    if (emailSubject) {
      db.emailLogs.unshift({
        id: "eml_" + Math.random().toString(36).substring(2, 7),
        to: db.bookings[idx].customerEmail,
        subject: emailSubject,
        body: emailBody,
        timestamp: new Date().toISOString(),
        type: emailType,
      });
    }
  }

  writeDb(db);
  res.json(db.bookings[idx]);
});

app.delete("/api/bookings/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  db.bookings = db.bookings.filter((b: any) => b.id !== req.params.id);
  writeDb(db);
  res.json({ message: "Booking removed from CRM database." });
});

// Testimonials management
app.post("/api/testimonials", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const newTst = {
    id: "tst_" + Math.random().toString(36).substring(2, 7),
    name: req.body.name || "Pristine Customer",
    carModel: req.body.carModel || "Supercar Owner",
    rating: Number(req.body.rating) || 5,
    comment: req.body.comment || "",
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    avatar: req.body.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120",
  };

  db.testimonials.unshift(newTst);
  writeDb(db);
  res.status(201).json(newTst);
});

app.delete("/api/testimonials/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  db.testimonials = db.testimonials.filter((t: any) => t.id !== req.params.id);
  writeDb(db);
  res.json({ message: "Testimonial removed successfully." });
});

// FAQs management
app.post("/api/faqs", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const newFaq = {
    id: "faq_" + Math.random().toString(36).substring(2, 7),
    name: req.body.question,
    question: req.body.question || "",
    answer: req.body.answer || "",
    category: req.body.category || "General",
  };

  db.faqs.push(newFaq);
  writeDb(db);
  res.status(201).json(newFaq);
});

app.put("/api/faqs/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const idx = db.faqs.findIndex((f: any) => f.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "FAQ not found." });

  db.faqs[idx] = {
    ...db.faqs[idx],
    question: req.body.question ?? db.faqs[idx].question,
    name: req.body.question ?? db.faqs[idx].question,
    answer: req.body.answer ?? db.faqs[idx].answer,
    category: req.body.category ?? db.faqs[idx].category,
  };

  writeDb(db);
  res.json(db.faqs[idx]);
});

app.delete("/api/faqs/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  db.faqs = db.faqs.filter((f: any) => f.id !== req.params.id);
  writeDb(db);
  res.json({ message: "FAQ removed successfully." });
});

// Gallery Items
app.post("/api/gallery", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  const newItem = {
    id: "gal_" + Math.random().toString(36).substring(2, 7),
    title: req.body.title || "Showroom Transformation",
    description: req.body.description || "",
    beforeImage: req.body.beforeImage || "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800",
    afterImage: req.body.afterImage || "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800",
  };

  db.gallery.push(newItem);
  writeDb(db);
  res.status(201).json(newItem);
});

app.delete("/api/gallery/:id", (req, res) => {
  const db = readDb();
  if (!db) return res.status(500).json({ error: "Database unavailable." });

  db.gallery = db.gallery.filter((g: any) => g.id !== req.params.id);
  writeDb(db);
  res.json({ message: "Gallery image removed." });
});


// ==========================================
// GEMINI API SERVER-SIDE INTEGRATION
// ==========================================

// 1. Service/Package AI copywriter helper
app.post("/api/ai/copywriter", async (req, res) => {
  const { topic, type, tone = "luxury" } = req.body;
  if (!topic) {
    return res.status(400).json({ error: "Please provide a subject or service name to write copy for." });
  }

  const ai = getAi();
  if (!ai) {
    // If Gemini key is not configured or in testing, return high-quality mock copywriting as fallback
    const luxuryFallbacks: Record<string, string> = {
      coating: "Crafted for discerning collectors who demand absolute aesthetic defense. This multi-stage silicon dioxide layer bonds deep into clear coats, throwing off water, solar rays, and road grime, leaving an mirror gloss of extreme spatial depth.",
      paint: "We treat the surface of your machine not like sheet metal, but like a glass sculpture. Utilizing multi-axis polishers and optical micro-compounds, we remove buffer scars, restoring absolute clarity and bringing base metallic flakes back to active life.",
      interior: "An immersive sensory retreat. We extract invisible pollutants from carpets using customized dry-steam loops, rehydrate leathers with custom neutral essential feeds, and restore fine Alcantara fibers back to their originally intended matte, premium nap."
    };
    const key = topic.toLowerCase().includes("coat") ? "coating" : topic.toLowerCase().includes("paint") ? "paint" : "interior";
    return res.json({
      text: luxuryFallbacks[key] || `Exquisite, meticulous hand-engineered ${topic} treatment. Fully bespoke attention, custom light-bar diagnostics, and surgical-grade application. Restores your valuable machine to state-of-the-art optical showroom prestige.`
    });
  }

  try {
    const prompt = `Write a premium, short, ultra-luxury description (around 1-3 sentences) suitable for a luxury automotive detailing studio website.
    The topic is: "${topic}".
    Content type should be a "${type || "marketing service explanation"}".
    Style: Minimalist luxury, high-end, extremely premium vocabulary (inspired by Porsche, Rolls-Royce, AMG, Aston Martin). Avoid generic cheap slogans. Speak of craftsmanship, optical clarity, depth, chemical bonding, and preservation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite chief marketing copywriter for ultra-luxury brands such as Porsche Design, Bugatti, and Rolls-Royce Bespoke."
      }
    });

    const result = response.text || "";
    res.json({ text: result.trim() });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    res.json({
      text: `Our bespoke ${topic} detailing process elevates the tactile and visual resonance of your vehicle, securing paint defense and depth. (Note: Fallback copy generated locally)`
    });
  }
});

// 2. Client response AI email writer helper
app.post("/api/ai/draft-email", async (req, res) => {
  const { customerName, carModel, serviceName, issueType } = req.body;
  if (!customerName || !carModel) {
    return res.status(400).json({ error: "customerName and carModel are required parameters." });
  }

  const ai = getAi();
  if (!ai) {
    // Elegant fallback email copy
    return res.json({
      subject: `Our Sincere Update on Your Detailing Request - Luxe Detail`,
      body: `Dear ${customerName},\n\nThank you for trusting Luxe Detailing Studio with your ${carModel}.\n\nRegarding your request for our ${serviceName || "Signature Detailing Service"}, we are writing to coordinate custom staging. We aim to allocate our master technician to your vehicle's paint correction mapping loop. Please let us know if Tuesday or Thursday fits your calendar best to staging this correction.\n\nCrafted Regards,\nLuxe Concierge Client Services`
    });
  }

  try {
    const prompt = `Draft a hyper-luxurious, tailored customer email response for a luxury car detailing boutique.
    Customer: "${customerName}"
    Vehicle: "${carModel}"
    Service of Interest: "${serviceName || "Bespoke Multi-axis Correction"}"
    Aesthetic focus: "${issueType || "coordinating drop-off timing and detailing staging constraints"}"
    Provide a professional Subject line and a beautifully formatted Email Body in a JSON response. Ensure the body looks highly personalized, inviting, respectful, and premium.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are a master of luxury customer concierge relationships, specializing in elite visual and technical advisory communication. Return JSON with 'subject' and 'body' properties only.",
      },
    });

    const textResult = response.text || "{}";
    try {
      const parsed = JSON.parse(textResult);
      res.json(parsed);
    } catch {
      res.json({
        subject: `Update Regarding Your ${carModel} detailing session`,
        body: textResult.replace(/\\n/g, "\n"),
      });
    }
  } catch (error) {
    console.error("Gemini Email drafting error:", error);
    res.json({
      subject: `Confirming Your ${carModel} Detailing Session`,
      body: `Dear ${customerName},\n\nWe look forward to hosting your beautiful ${carModel} for our exclusive ${serviceName || "Detailing"} program. We stand ready to deliver showroom perfection.\n\nWith distinction,\nLuxe Detailing Team`,
    });
  }
});


// ==========================================
// VITE AND STATIC ASSETS HANDLING MIDDLEWARE
// ==========================================
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Start Server on Port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Luxury Detailing Server actively running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Critical server boot error:", err);
});
