import { BookOpen, Grid2X2, Home, MapPin } from 'lucide-react';
import type { AppTab } from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BottomNavProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
}

export function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  const waUrl = buildWhatsAppUrl();

  const tabClass = (active: boolean) =>
    `relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B4332] sm:text-xs ${
      active
        ? 'font-semibold text-[#1B4332]'
        : 'text-[#5A6E67] hover:text-[#14221E]'
    }`;

  return (
    <nav
      aria-label="Navigasi bawah aplikasi"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE4E0] bg-white/95 backdrop-blur-md pb-safe"
    >
      <div className="mx-auto grid h-14 max-w-3xl grid-cols-5 items-center sm:h-16">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          aria-current={activeTab === 'beranda' ? 'page' : undefined}
          className={tabClass(activeTab === 'beranda')}
        >
          {activeTab === 'beranda' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-4 top-0 h-[2px] rounded-b-full bg-[#1B4332]"
            />
          )}
          <Home className="h-5 w-5" strokeWidth={activeTab === 'beranda' ? 2.2 : 1.75} />
          <span>Beranda</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('layanan')}
          aria-current={activeTab === 'layanan' ? 'page' : undefined}
          className={tabClass(activeTab === 'layanan')}
        >
          {activeTab === 'layanan' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-4 top-0 h-[2px] rounded-b-full bg-[#1B4332]"
            />
          )}
          <Grid2X2 className="h-5 w-5" strokeWidth={activeTab === 'layanan' ? 2.2 : 1.75} />
          <span>Layanan</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('wilayah')}
          aria-current={activeTab === 'wilayah' ? 'page' : undefined}
          className={tabClass(activeTab === 'wilayah')}
        >
          {activeTab === 'wilayah' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-4 top-0 h-[2px] rounded-b-full bg-[#1B4332]"
            />
          )}
          <MapPin className="h-5 w-5" strokeWidth={activeTab === 'wilayah' ? 2.2 : 1.75} />
          <span>Wilayah</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('artikel')}
          aria-current={activeTab === 'artikel' ? 'page' : undefined}
          className={tabClass(activeTab === 'artikel')}
        >
          {activeTab === 'artikel' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-4 top-0 h-[2px] rounded-b-full bg-[#1B4332]"
            />
          )}
          <BookOpen className="h-5 w-5" strokeWidth={activeTab === 'artikel' ? 2.2 : 1.75} />
          <span>Artikel</span>
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp 081401610376"
          className="flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#0E7A3E] transition-colors hover:text-[#0B6332] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E7A3E] sm:text-xs"
        >
          <WhatsAppIcon variant="emblem" className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
