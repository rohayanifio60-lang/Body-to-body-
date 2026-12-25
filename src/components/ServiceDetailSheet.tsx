import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { ServiceItem } from '../types';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceDetailSheetProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestBookingForm: (serviceName: string) => void;
}

export function ServiceDetailSheet({
  service,
  onClose,
  onRequestBookingForm,
}: ServiceDetailSheetProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const waUrl = buildWhatsAppUrl({ serviceName: service.name });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#14221E]/55 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-detail-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#DCE4E0] px-5 py-3.5 sm:px-6">
          <div className="flex flex-col">
            <div
              aria-hidden="true"
              className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#CBD5D0] sm:hidden"
            />
            <span className="text-xs font-medium text-[#62756E]">
              Detail layanan · {service.availability}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail layanan"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#485C55] transition-colors hover:bg-[#F2F6F4] hover:text-[#14221E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EDF2EF]">
            <SafeImage
              src={service.image}
              alt={service.imageAlt}
              fallbackTitle={service.name}
              className="h-full w-full object-cover"
            />
          </div>

          <h2
            id="service-detail-title"
            className="mt-5 font-display text-3xl font-bold leading-tight text-[#14221E] sm:text-4xl"
          >
            {service.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#1B4332]">
            {service.tagline}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#485C55] sm:text-base">
            {service.description}
          </p>

          <div className="mt-6 border-t border-[#EDF2EF] pt-5">
            <h3 className="text-sm font-semibold text-[#14221E]">
              Keunggulan & kenyamanan layanan
            </h3>
            <ul className="mt-3 space-y-2.5">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#485C55]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]"
                    strokeWidth={2.2}
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-xl bg-[#F6F8F7] px-4 py-3.5 text-sm text-[#485C55]">
            <span className="font-semibold text-[#14221E]">Cocok untuk: </span>
            {service.suitableFor}. Informasi pemesanan dan jadwal terapis dikonfirmasi langsung melalui WhatsApp resmi ({WHATSAPP_DISPLAY_NUMBER}).
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#DCE4E0] bg-white px-5 py-4 sm:flex-row sm:px-6 pb-safe">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7A3E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
          >
            <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
            <span>Booking via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onRequestBookingForm(service.name);
              onClose();
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DCE4E0] bg-white px-5 py-2.5 text-sm font-medium text-[#14221E] transition-colors hover:bg-[#F2F6F4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Pilih Wilayah di Form
          </button>
        </div>
      </div>
    </div>
  );
}
