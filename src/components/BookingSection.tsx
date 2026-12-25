import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, RotateCcw } from 'lucide-react';
import {
  PREFERRED_TIME_OPTIONS,
  REGION_ARTICLES,
  SERVICES,
} from '../data/catalog';
import type { BookingFormState } from '../types';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  validateBookingForm,
  WHATSAPP_DISPLAY_NUMBER,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  initialServiceName?: string;
  initialRegionName?: string;
}

export function BookingSection({
  initialServiceName,
  initialRegionName,
}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    customerName: '',
    serviceName: initialServiceName || SERVICES[0].name,
    regionName: initialRegionName || REGION_ARTICLES[0].regionName,
    preferredTime: PREFERRED_TIME_OPTIONS[0],
    locationNote: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');

  useEffect(() => {
    if (initialServiceName) {
      setForm((prev) => ({ ...prev, serviceName: initialServiceName }));
      setSubmittedUrl(null);
    }
  }, [initialServiceName]);

  useEffect(() => {
    if (initialRegionName) {
      setForm((prev) => ({ ...prev, regionName: initialRegionName }));
      setSubmittedUrl(null);
    }
  }, [initialRegionName]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateBookingForm(form);
    if (!result.isValid) {
      setErrors(result.errors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const msg = buildWhatsAppMessage({
      customerName: form.customerName,
      serviceName: form.serviceName,
      regionName: form.regionName,
      preferredTime: form.preferredTime,
      locationNote: form.locationNote,
    });
    const url = buildWhatsAppUrl({
      customerName: form.customerName,
      serviceName: form.serviceName,
      regionName: form.regionName,
      preferredTime: form.preferredTime,
      locationNote: form.locationNote,
    });
    setSubmittedMessage(msg);
    setSubmittedUrl(url);
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setSubmittedMessage('');
    setErrors({});
  };

  const inputClass =
    'mt-1.5 w-full min-h-[46px] rounded-xl border border-[#CED8D3] bg-white px-3.5 py-2.5 text-sm text-[#14221E] placeholder:text-[#7B8E87] transition-colors focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15';
  const selectClass = `${inputClass} appearance-none pr-10 cursor-pointer`;

  return (
    <section
      id="booking-section"
      aria-labelledby="booking-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="grid gap-8 rounded-3xl border border-[#DCE4E0] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-[#62756E]">
              Pemesanan langsung · 24 jam penuh
            </p>
            <h2
              id="booking-heading"
              className="mt-2 font-display text-3xl font-bold leading-tight text-[#14221E] sm:text-[42px]"
            >
              Booking terapis langsung via WhatsApp
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#485C55] sm:text-base">
              Siapkan pilihan layanan dan wilayah Jakarta Anda, lalu terhubung langsung ke admin WhatsApp resmi untuk informasi lengkap dan penjadwalan terapis 24 jam.
            </p>
          </div>

          <div className="mt-8 border-t border-[#EDF2EF] pt-6">
            <p className="text-xs font-medium text-[#62756E]">
              Nomor WhatsApp resmi 24 jam
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-3 text-xl font-bold tabular-nums text-[#14221E] transition-colors hover:text-[#0E7A3E]"
            >
              <WhatsAppIcon variant="emblem" className="h-8 w-8 shrink-0" />
              <span>{WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
            <p className="mt-2 text-xs text-[#62756E]">
              Jakarta Pusat · Jakarta Selatan · Jakarta Timur · Jakarta Utara · Jakarta Barat
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submittedUrl ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-[#C9E6D4] bg-[#F2FAF5] p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0E7A3E]" />
                <div>
                  <h3 className="text-lg font-semibold text-[#14221E]">
                    Pesan booking siap dikirim
                  </h3>
                  <p className="mt-1 text-sm text-[#485C55]">
                    Silakan tekan tombol di bawah untuk membuka percakapan WhatsApp resmi dengan admin kami.
                  </p>
                </div>
              </div>

              <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[#DCE4E0] bg-white p-4 font-sans text-xs leading-relaxed text-[#2F413B] sm:text-sm">
                {submittedMessage}
              </pre>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7A3E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
                >
                  <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
                  <span>Buka WhatsApp Sekarang</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DCE4E0] bg-white px-4 py-2.5 text-sm font-medium text-[#14221E] transition-colors hover:bg-[#F2F6F4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ubah Pesan</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-medium text-[#14221E]"
                >
                  Nama panggilan
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={form.customerName}
                  onChange={(event) => {
                    setForm((prev) => ({
                      ...prev,
                      customerName: event.target.value,
                    }));
                    if (errors.customerName) {
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }
                  }}
                  placeholder="Contoh: Budi"
                  aria-invalid={Boolean(errors.customerName)}
                  aria-describedby={errors.customerName ? 'booking-name-error' : undefined}
                  className={inputClass}
                />
                {errors.customerName && (
                  <p
                    id="booking-name-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#B42318]"
                  >
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-medium text-[#14221E]"
                  >
                    Pilihan layanan
                  </label>
                  <div className="relative">
                    <select
                      id="booking-service"
                      value={form.serviceName}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          serviceName: event.target.value,
                        }))
                      }
                      className={selectClass}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-[#485C55]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-region"
                    className="block text-sm font-medium text-[#14221E]"
                  >
                    Wilayah Jakarta
                  </label>
                  <div className="relative">
                    <select
                      id="booking-region"
                      value={form.regionName}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          regionName: event.target.value,
                        }))
                      }
                      className={selectClass}
                    >
                      {REGION_ARTICLES.map((region) => (
                        <option key={region.id} value={region.regionName}>
                          {region.regionName}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-[#485C55]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-medium text-[#14221E]"
                  >
                    Perkiraan waktu
                  </label>
                  <div className="relative">
                    <select
                      id="booking-time"
                      value={form.preferredTime}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredTime: event.target.value,
                        }))
                      }
                      className={selectClass}
                    >
                      {PREFERRED_TIME_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-[#485C55]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-note"
                    className="block text-sm font-medium text-[#14221E]"
                  >
                    Patokan area / hotel (opsional)
                  </label>
                  <input
                    id="booking-note"
                    type="text"
                    value={form.locationNote}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        locationNote: event.target.value,
                      }))
                    }
                    placeholder="Contoh: Apartemen area Kemang"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E7A3E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
                >
                  <WhatsAppIcon variant="mono" className="h-5 w-5 shrink-0" />
                  <span>Siapkan Pesan Booking WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
