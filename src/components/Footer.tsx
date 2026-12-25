import type { AppTab } from '../types';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (tab: AppTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const waUrl = buildWhatsAppUrl();

  return (
    <footer className="border-t border-[#DCE4E0] bg-white pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-[26px] font-bold text-[#14221E]">
              Body to Body massage
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#485C55]">
              Layanan massage 24 jam dengan terapis profesional untuk wilayah Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara, dan Jakarta Barat.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[#14221E]">Menu</p>
            <ul className="mt-3 space-y-2 text-sm text-[#485C55]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beranda')}
                  className="hover:text-[#1B4332]"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('layanan')}
                  className="hover:text-[#1B4332]"
                >
                  Layanan Massage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wilayah')}
                  className="hover:text-[#1B4332]"
                >
                  Wilayah Jakarta
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('artikel')}
                  className="hover:text-[#1B4332]"
                >
                  Artikel
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-[#1B4332]"
                >
                  Booking WhatsApp
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[#14221E]">
              Pemesanan & Informasi
            </p>
            <p className="mt-3 text-sm text-[#485C55]">
              Hubungi langsung via WhatsApp untuk informasi pemesanan, ketersediaan jadwal, dan booking terapis 24 jam.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0E7A3E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
            >
              <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
              <span className="tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#EDF2EF] pt-6 text-xs text-[#62756E] sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Body to Body massage. Seluruh hak cipta dilindungi.</p>
          <p className="mt-1 sm:mt-0">Layanan 24 Jam · Seluruh Wilayah Jakarta</p>
        </div>
      </div>
    </footer>
  );
}
