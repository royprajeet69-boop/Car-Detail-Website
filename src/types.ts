export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  slug: string;
  details: string[];
}

export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  carModel: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  packageId?: string;
  serviceName: string;
  packageName?: string;
  date: string;
  time: string;
  carMake: string;
  carModel: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: 'Inter' | 'Space Grotesk' | 'Outfit' | 'Playfair Display';
  logoText: string;
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  address: string;
  activeThemeName: 'Noir' | 'Platinum' | 'Gold Royale' | 'Electric Carbon';
}

export interface EmailLog {
  id: string;
  to: string;
  subject: string;
  body: string;
  timestamp: string;
  type: 'booking_created' | 'booking_confirmed' | 'booking_cancelled' | 'custom';
}

export interface DashboardStats {
  views: number;
  conversions: number; // percentage
  bookingsCount: number;
  revenue: number;
}

export interface FullDataState {
  services: Service[];
  packages: Package[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  gallery: GalleryItem[];
  bookings: Booking[];
  theme: ThemeConfig;
  emailLogs: EmailLog[];
  stats: DashboardStats;
}
