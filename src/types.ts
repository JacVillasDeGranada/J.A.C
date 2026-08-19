export type Currency = 'COP' | 'USD' | 'EUR' | 'GBP';
export type Language = 'ES' | 'EN';

export type VillaStatus = 'available' | 'reserved' | 'custom_build' | 'sold';

// Legacy Villa types preserved for backward compatibility
export interface Villa {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  status: VillaStatus;
  priceEUR: number;
  bedrooms: number;
  bathrooms: number;
  builtSqM: number;
  plotSqM: number;
  viewType: string;
  heroImage: string;
  gallery: string[];
  description: {
    EN: string;
    ES: string;
  };
  keyFeatures: {
    EN: string[];
    ES: string[];
  };
  lotNumber: number;
  elevationMeters: number;
  yearBuilt: number;
  estimatedRentalYieldPercent: number;
  floorPlanUrl?: string;
  virtualTour360Images?: string[];
}

export interface EstateLot {
  id: string;
  lotNumber: number;
  villaId?: string;
  surfaceSqM: number;
  maxBuiltSqM: number;
  status: VillaStatus;
  elevation: number;
  svgCoords: {
    cx: number;
    cy: number;
    r: number;
    path?: string;
  };
  orientation: string;
}

export interface Amenity {
  id: string;
  iconName: string;
  title: {
    EN: string;
    ES: string;
  };
  description: {
    EN: string;
    ES: string;
  };
  image: string;
}

// VILLAS DE GRANADA COMMUNITY TYPES

export type ModerationStatus = 'pending' | 'approved' | 'rejected';

export interface Comercio {
  id: string;
  name: string;
  category: 'Panadería & Granero' | 'Restaurantes & Comida' | 'Servicios & Arreglos' | 'Salud & Belleza' | 'Ferretería & Hogar' | 'Mascotas' | 'Educación & Tecnología' | 'Otro';
  description: string;
  imageUrl: string;
  phone: string;
  whatsapp: string;
  address: string;
  schedule: string;
  googleMapsUrl: string;
  latitude?: number;
  longitude?: number;
  instagramUrl?: string;
  facebookUrl?: string;
  deliveryAvailable: boolean;
  featured: boolean;
  status: ModerationStatus;
  createdAt: string;
  ownerName?: string;
  ownerEmail?: string;
}

export type ReservationStatus = 'disponible' | 'pendiente' | 'reservado';

export interface SalonSlot {
  timeRange: string; // e.g. "08:00 - 12:00", "13:00 - 17:00", "18:00 - 22:00"
  status: ReservationStatus;
  reservationId?: string;
}

export interface SalonReservation {
  id: string;
  radicateCode: string;
  date: string; // YYYY-MM-DD
  timeRange: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  houseOrApartment: string;
  eventType: string; // e.g. "Cumpleaños", "Asamblea Comunal", "Evento Familiar"
  attendeesCount: number;
  status: 'pendiente' | 'aprobada' | 'rechazada';
  createdAt: string;
  notes?: string;
}

export type PqrsCategory = 'Petición' | 'Queja' | 'Reclamo' | 'Sugerencia' | 'Mantenimiento';
export type PqrsStatus = 'Recibida' | 'En revisión' | 'En proceso' | 'Respondida' | 'Cerrada';

export interface PQRS {
  id: string;
  radicateCode: string; // e.g. "PQRS-2026-00482"
  category: PqrsCategory;
  subject: string;
  description: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  addressOrUnit: string;
  status: PqrsStatus;
  response?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CommunityNews {
  id: string;
  title: string;
  category: 'Comunidad' | 'Junta Comunal' | 'Mantenimiento' | 'Eventos' | 'Seguridad' | 'Proyectos';
  date: string;
  imageUrl: string;
  excerpt: string;
  content: string;
  featured?: boolean;
  author: string;
}

export interface TransparencyDocument {
  id: string;
  title: string;
  category: 'Acta' | 'Informe Financiero' | 'Estatuto' | 'Presupuesto' | 'Contrato' | 'Circular' | 'Reglamento';
  date: string;
  fileUrl: string;
  fileSize: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX';
  downloads: number;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Eventos' | 'Obras' | 'Parque' | 'Asambleas' | 'Salón Comunal' | 'Navidad & Festival';
  imageUrl: string;
  date: string;
  description: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: 'Crear' | 'Editar' | 'Eliminar' | 'Aprobar' | 'Rechazar' | 'Actualizar Estado';
  module: 'Comercios' | 'Reservas' | 'PQRS' | 'Noticias' | 'Transparencia' | 'Galería' | 'Sitio Web' | 'Directiva' | 'Cursos';
  details: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  schedule: string;
  startDate?: string;
  endDate?: string;
  rate: string;
  contactNumber: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  villaId?: string;
  inquiryType: 'general' | 'salon' | 'comercio' | 'pqrs';
  preferredDate?: string;
  message: string;
}

// SITE CONFIGURATION & CONTENT MANAGEMENT TYPES (SUPERUSER CONTROL)

export interface DirectivaMember {
  id: string;
  name: string;
  role: string; // e.g. "Presidente Junta", "Vicepresidente", "Secretaria"
  email: string;
  phone: string;
  photoUrl: string;
  bio: string;
}

export interface QuickServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  link: string;
  iconName: string;
  badge?: string;
}

export interface HomeConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  bannerImage: string;
  lema: string;
  statsHabitantes: string;
  statsAnios: string;
  statsFamilias: string;
}

export interface AboutConfig {
  title: string;
  subtitle: string;
  mision: string;
  vision: string;
  leyJac: string;
  personeriaJuridica: string;
  bannerImage: string;
  directivaMembers: DirectivaMember[];
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  salonAddress: string;
  salonCapacity: string;
  salonHourlyRate: string;
  salonDeposit: string;
  salonRules: string[];
  quickServices: QuickServiceItem[];
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  address: string;
  phone: string;
  email: string;
  schedule: string;
  emergencyPhone: string;
  whatsappNumber?: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
}

export interface LocationConfig {
  title: string;
  subtitle: string;
  address: string;
  googleMapsEmbedUrl: string;
  googleMapsUrl: string;
  coordinates: string;
  limitsNorth: string;
  limitsSouth: string;
  limitsEast: string;
  limitsWest: string;
  sitpRoutes: string[];
}

export interface SiteConfig {
  home: HomeConfig;
  about: AboutConfig;
  services: ServicesConfig;
  contact: ContactConfig;
  location: LocationConfig;
}

