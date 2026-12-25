import { useEffect } from 'react';
import { Check, MapPin, X } from 'lucide-react';
import type { RegionArticle } from '../types';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticleReaderSheetProps {
  article: RegionArticle | null;
  onClose: () => void;
  onBookRegion: (regionName: string) => void;
}

export function ArticleReaderSheet({
  article,
  onClose,
  onBookRegion,
}: ArticleReaderSheetProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const waUrl = buildWhatsAppUrl({
    regionName: article.regionName,
  });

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
        aria-labelledby="article-reader-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#DCE4E0] px-5 py-3.5 sm:px-6">
          <div className="flex flex-col">
            <div
              aria-hidden="true"
              className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#CBD5D0] sm:hidden"
            />
            <span className="text-xs font-medium text-[#62756E]">
              Artikel wilayah · {article.regionName} · {article.readTime}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup artikel"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#485C55] transition-colors hover:bg-[#F2F6F4] hover:text-[#14221E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <article className="overflow-y-auto px-5 py-6 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-[#62756E]">
            <MapPin className="h-3.5 w-3.5 text-[#1B4332]" />
            <span>{article.regionName}</span>
            <span aria-hidden="true">·</span>
            <span>{article.availabilityNote}</span>
          </div>

          <h2
            id="article-reader-title"
            className="mt-3 font-display text-3xl font-bold leading-tight text-[#14221E] sm:text-4xl"
          >
            {article.title}
          </h2>

          <p className="mt-3 text-sm text-[#62756E]">
            Fokus layanan populer: {article.serviceFocus}
          </p>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#2F413B]">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 28)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 border-t border-[#EDF2EF] pt-5">
            <h3 className="text-sm font-semibold text-[#14221E]">
              Area cakupan utama {article.regionName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#485C55]">
              {article.neighborhoods.join(' · ')}
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-[#F6F8F7] p-5">
            <h3 className="text-sm font-semibold text-[#14221E]">
              Mengapa memilih kami di {article.regionName}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {article.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#485C55]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]"
                    strokeWidth={2.2}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-[#14221E]">
              {article.closingNote}
            </p>
          </div>
        </article>

        <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#DCE4E0] bg-white px-5 py-4 sm:flex-row sm:px-6 pb-safe">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7A3E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
          >
            <WhatsAppIcon variant="mono" className="h-4 w-4 shrink-0" />
            <span>Chat WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onBookRegion(article.regionName);
              onClose();
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DCE4E0] bg-white px-5 py-2.5 text-sm font-medium text-[#14221E] transition-colors hover:bg-[#F2F6F4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Isi Form Pemesanan
          </button>
        </div>
      </div>
    </div>
  );
}
