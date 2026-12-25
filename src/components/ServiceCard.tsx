import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceCardProps {
  service: ServiceItem;
  onOpenDetail: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onOpenDetail }: ServiceCardProps) {
  const waUrl = buildWhatsAppUrl({ serviceName: service.name });

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE4E0] bg-white transition-colors hover:border-[#BDCCC5]">
      <button
        type="button"
        onClick={() => onOpenDetail(service)}
        aria-label={`Lihat detail layanan ${service.name}`}
        className="group relative aspect-[4/3] w-full overflow-hidden bg-[#EDF2EF] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B4332]"
      >
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          fallbackTitle={service.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs text-[#62756E]">
          <span className="tabular-nums">{service.code}</span>
          <span aria-hidden="true">·</span>
          <span>{service.availability}</span>
          <span aria-hidden="true">·</span>
          <span>Konfirmasi via WA</span>
        </div>

        <h3 className="mt-2 font-display text-[28px] font-bold leading-tight text-[#14221E] sm:text-[32px]">
          {service.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#485C55]">
          {service.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-[#EDF2EF]">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Booking ${service.name} via WhatsApp`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7A3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
          >
            <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
            <span>Pesan WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenDetail(service)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 rounded-xl border border-[#DCE4E0] bg-white px-4 py-2.5 text-sm font-medium text-[#14221E] transition-colors hover:bg-[#F2F6F4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <span>Detail</span>
            <ArrowUpRight className="h-4 w-4 text-[#485C55]" />
          </button>
        </div>
      </div>
    </article>
  );
}
