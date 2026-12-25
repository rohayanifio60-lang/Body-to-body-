import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  onNavigateHome: () => void;
}

export function Header({ onNavigateHome }: HeaderProps) {
  const quickWaUrl = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[#DCE4E0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="whitespace-nowrap shrink-0 font-display text-2xl font-bold tracking-tight text-[#14221E] transition-colors hover:text-[#1B4332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:text-[26px]"
        >
          Body to Body massage
        </button>

        <div className="flex shrink-0 items-center">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi WhatsApp 081401610376"
            className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-[#0E7A3E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B6332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E] sm:px-4 sm:text-sm"
          >
            <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
