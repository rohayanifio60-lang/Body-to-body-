export type AppTab = 'beranda' | 'layanan' | 'wilayah' | 'artikel' | 'booking';

export type RegionId =
  | 'all'
  | 'jakarta-pusat'
  | 'jakarta-selatan'
  | 'jakarta-timur'
  | 'jakarta-utara'
  | 'jakarta-barat';

export type SpecificRegionId = Exclude<RegionId, 'all'>;

export type ServiceId =
  | 'body-massage'
  | 'body-massage-scrub'
  | 'massage-vitality'
  | 'body-to-body-massage';

export interface ServiceItem {
  id: ServiceId;
  code: string;
  name: string;
  shortLabel: string;
  tagline: string;
  summary: string;
  description: string;
  benefits: string[];
  suitableFor: string;
  availability: string;
  image: string;
  imageAlt: string;
}

export interface RegionArticle {
  id: SpecificRegionId;
  regionName: string;
  shortCode: string;
  title: string;
  excerpt: string;
  readTime: string;
  neighborhoods: string[];
  serviceFocus: string;
  availabilityNote: string;
  paragraphs: string[];
  highlights: string[];
  closingNote: string;
}

export interface BookingFormState {
  customerName: string;
  serviceName: string;
  regionName: string;
  preferredTime: string;
  locationNote: string;
}

export interface BookingValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof BookingFormState, string>>;
}
