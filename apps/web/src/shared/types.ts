// Domain Models based on PRD & System Architecture

export type SeasonType = 'summer' | 'winter' | 'all_season';
export type VehicleCategory = 'passenger' | 'suv' | 'light_truck';
export type FuelRating = 'A' | 'B' | 'C' | 'D' | 'E';
export type WetGripRating = 'A' | 'B' | 'C' | 'D' | 'E';

export interface ProductVariant {
  id: string;
  dotYear: number; // e.g. 2024, 2025, 2026
  price: number;
  oldPrice?: number;
  stock: number;
  sku: string;
}

export interface TireProduct {
  id: string;
  brand: string;
  patternName: string;
  category: VehicleCategory;
  season: SeasonType;
  width: number;       // e.g. 215 or 205
  ratio: number;       // e.g. 60 or 55
  rimDiameter: number; // e.g. 17 or 16
  loadIndex: string;   // e.g. "100" or "91"
  speedRating: string; // e.g. "V" or "H"
  loadCapacityKg?: string; // e.g. "100 (800 kg)"
  speedMaxKmh?: string;    // e.g. "V (240 km/s)"
  isEVReady: boolean;
  isRunFlat: boolean;
  isXL: boolean;
  has3PMSF: boolean;   // Three Peak Mountain Snow Flake
  isDomestic?: boolean; // Yerli Üretim (Petlas, Lassa)
  oemApproval?: string; // e.g. "MO", "*"
  
  // EU Tire Label Standard
  fuelEfficiency: FuelRating;
  wetGrip: WetGripRating;
  noiseDb: number;
  noiseClass: 1 | 2 | 3;
  
  // DOT Variants (PRD 3.2: Different production years have separate stock and pricing)
  variants: ProductVariant[];
  selectedDotYear?: number;
  
  description: string;
  features: string[];
  compatibleCars: string[];
  imageUrl: string;
  thumbnails?: string[];
  eprelCode: string;
  warrantyYears: number;
  stockCode: string;
  rating?: number;
  reviewCount?: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  pricePerUnit: number;
  unit: string;
  durationMinutes: number;
  iconName: string;
  popular?: boolean;
}

export interface CartItem {
  product: TireProduct;
  selectedDot: number;
  quantity: number;
  withAssembly: boolean;
  assemblyPricePerTire: number;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  plateNumber: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  appointmentDate: string;
  timeSlot: string;
  bayLift: string;
  technicianName: string;
  status: AppointmentStatus;
  notes?: string;
  totalAmount: number;
  isHotelCustomer?: boolean;
}

export interface TreadDepthRecord {
  frontLeft: number;
  frontRight: number;
  rearLeft: number;
  rearRight: number;
}

export interface TireHotelRecord {
  id: string;
  plateNumber: string;
  customerName: string;
  customerPhone: string;
  vehicleBrandModel: string;
  storageLocation: string;
  seasonType: SeasonType;
  tireBrandModel: string;
  tireSize: string;
  dotYear: number;
  hasRims: boolean;
  treadDepthMm: TreadDepthRecord;
  intakeDate: string;
  estimatedReturnDate: string;
  status: 'stored' | 'ready_for_pickup' | 'delivered';
  conditionNotes: string;
  qrCode: string;
}

export interface Vehicle {
  plateNumber: string;
  brand: string;
  model: string;
  year: number;
  recommendedTireSize: string;
  alternativeSizes: string[];
  currentMileage: number;
  customerId: string;
}

export interface ServiceLog {
  id: string;
  date: string;
  plateNumber: string;
  operationsPerformed: string[];
  tiresMounted?: string;
  dotYear?: number;
  mileage: number;
  technician: string;
  totalAmount: number;
  notes: string;
}

export interface Customer {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  vehicles: Vehicle[];
}

export interface AutomationCampaign {
  id: string;
  title: string;
  triggerSeason: 'winter' | 'spring_summer' | 'rotation';
  targetCount: number;
  messageTemplate: string;
  lastRunDate?: string;
  status: 'active' | 'scheduled' | 'draft';
}

// Order & Tracking Domain Models
export type OrderStatus = 'received' | 'preparing' | 'ready_for_service' | 'completed' | 'cancelled';
export type PaymentMethod = 'cc' | 'eft' | 'workshop_pay';
export type PaymentStatus = 'paid' | 'pending_at_workshop' | 'eft_pending';

export interface OrderItemRecord {
  productId: string;
  brand: string;
  patternName: string;
  dotYear: number;
  size: string;
  quantity: number;
  unitPrice: number;
  withAssembly: boolean;
  assemblyPricePerTire: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  plateNumber: string;
  carModel: string;
  deliveryType: 'workshop' | 'shipping';
  appointmentDate?: string;
  timeSlot?: string;
  bayLift?: string;
  items: OrderItemRecord[];
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  totalAmount: number;
  installment: number;
  orderStatus: OrderStatus;
  notes?: string;
  revisedAt?: string;
}
