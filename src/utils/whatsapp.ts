import type {
  BookingFormState,
  BookingValidationResult,
  RegionArticle,
  RegionId,
} from '../types';

export const WHATSAPP_DISPLAY_NUMBER = '081401610376';
export const WHATSAPP_INTERNATIONAL_NUMBER = '6281401610376';

export interface WhatsAppMessageParams {
  serviceName?: string;
  regionName?: string;
  customerName?: string;
  preferredTime?: string;
  locationNote?: string;
}

export function buildWhatsAppMessage(params: WhatsAppMessageParams = {}): string {
  const lines: string[] = [
    'Halo Admin Body to Body massage,',
    'Saya ingin menanyakan informasi pemesanan dan ketersediaan terapis 24 jam.',
  ];

  const details: string[] = [];
  if (params.customerName?.trim()) {
    details.push(`Nama: ${params.customerName.trim()}`);
  }
  if (params.serviceName?.trim()) {
    details.push(`Layanan: ${params.serviceName.trim()}`);
  }
  if (params.regionName?.trim()) {
    details.push(`Wilayah: ${params.regionName.trim()}`);
  }
  if (params.preferredTime?.trim()) {
    details.push(`Perkiraan Waktu: ${params.preferredTime.trim()}`);
  }
  if (params.locationNote?.trim()) {
    details.push(`Catatan Lokasi: ${params.locationNote.trim()}`);
  }

  if (details.length > 0) {
    lines.push('', ...details);
  }

  lines.push('', 'Mohon info jadwal dan konfirmasi booking terapis. Terima kasih.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(params: WhatsAppMessageParams = {}): string {
  const message = buildWhatsAppMessage(params);
  return `https://wa.me/${WHATSAPP_INTERNATIONAL_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function filterArticlesByRegion(
  articles: RegionArticle[],
  regionId: RegionId,
  searchQuery = ''
): RegionArticle[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesRegion = regionId === 'all' || article.id === regionId;
    if (!matchesRegion) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      article.regionName,
      article.title,
      article.excerpt,
      article.serviceFocus,
      ...article.neighborhoods,
      ...article.paragraphs,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function validateBookingForm(form: BookingFormState): BookingValidationResult {
  const errors: Partial<Record<keyof BookingFormState, string>> = {};

  if (!form.customerName.trim()) {
    errors.customerName = 'Mohon isi nama panggilan Anda.';
  } else if (form.customerName.trim().length < 2) {
    errors.customerName = 'Nama minimal terdiri dari 2 huruf.';
  }

  if (!form.serviceName.trim()) {
    errors.serviceName = 'Pilih layanan massage yang diinginkan.';
  }

  if (!form.regionName.trim()) {
    errors.regionName = 'Pilih wilayah Jakarta tujuan.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function containsPriceText(text: string): boolean {
  const pricePattern = /\b(rp\.?|idr|ribu|juta|harga|tarif|biaya|discount|diskon)\b|\b\d{2,3}\s*k\b/i;
  return pricePattern.test(text);
}
