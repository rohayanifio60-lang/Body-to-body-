import { ArrowRight, MapPin, Search, X } from 'lucide-react';
import type { RegionArticle, RegionId } from '../types';
import { buildWhatsAppUrl, filterArticlesByRegion } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RegionsArticlesSectionProps {
  articles: RegionArticle[];
  selectedRegion: RegionId;
  searchQuery: string;
  onSelectRegion: (regionId: RegionId) => void;
  onSearchChange: (value: string) => void;
  onOpenArticle: (article: RegionArticle) => void;
  showSearch?: boolean;
  headingTitle?: string;
  headingSubtitle?: string;
}

const REGION_TABS: Array<{ id: RegionId; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'jakarta-pusat', label: 'Jakarta Pusat' },
  { id: 'jakarta-selatan', label: 'Jakarta Selatan' },
  { id: 'jakarta-timur', label: 'Jakarta Timur' },
  { id: 'jakarta-utara', label: 'Jakarta Utara' },
  { id: 'jakarta-barat', label: 'Jakarta Barat' },
];

export function RegionsArticlesSection({
  articles,
  selectedRegion,
  searchQuery,
  onSelectRegion,
  onSearchChange,
  onOpenArticle,
  showSearch = true,
  headingTitle = 'Artikel & Wilayah Layanan Jakarta',
  headingSubtitle = 'Layanan terpercaya 24 jam dengan terapis profesional menjangkau Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara, dan Jakarta Barat.',
}: RegionsArticlesSectionProps) {
  const filtered = filterArticlesByRegion(articles, selectedRegion, searchQuery);

  return (
    <section
      id="wilayah-artikel"
      aria-labelledby="regions-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#62756E]">
            Jangkauan 5 wilayah Jakarta · Terapis profesional
          </p>
          <h2
            id="regions-heading"
            className="mt-2 font-display text-3xl font-bold leading-tight text-[#14221E] sm:text-[42px]"
          >
            {headingTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#485C55] sm:text-base">
            {headingSubtitle}
          </p>
        </div>

        {showSearch && (
          <div className="w-full lg:w-72">
            <label htmlFor="article-search" className="sr-only">
              Cari artikel atau kecamatan di Jakarta
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#62756E]"
                aria-hidden="true"
              />
              <input
                id="article-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Cari wilayah atau area..."
                className="min-h-[44px] w-full rounded-xl border border-[#DCE4E0] bg-white pl-10 pr-9 text-sm text-[#14221E] placeholder:text-[#7B8E87] transition-colors focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#62756E] hover:bg-[#F2F6F4] hover:text-[#14221E]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div
        role="group"
        aria-label="Filter wilayah Jakarta"
        className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {REGION_TABS.map((tab) => {
          const isActive = selectedRegion === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectRegion(tab.id)}
              aria-pressed={isActive}
              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-xl border px-4 py-2 text-xs font-medium transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                isActive
                  ? 'border-[#1B4332] bg-[#1B4332] text-white'
                  : 'border-[#DCE4E0] bg-white text-[#485C55] hover:bg-[#F2F6F4] hover:text-[#14221E]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#DCE4E0] bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#14221E]">
            Artikel untuk pencarian tersebut tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-[#485C55]">
            Coba kata kunci lain seperti Kemang, Menteng, Kelapa Gading, Rawamangun, atau Puri Indah.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectRegion('all');
              onSearchChange('');
            }}
            className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#1B4332] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
          >
            Tampilkan Semua Wilayah
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, index) => {
            const waUrl = buildWhatsAppUrl({ regionName: article.regionName });
            const isFeatured =
              selectedRegion === 'all' && !searchQuery && index === 0;

            return (
              <article
                key={article.id}
                className={`flex flex-col justify-between rounded-2xl border border-[#DCE4E0] bg-white p-5 transition-colors hover:border-[#BDCCC5] sm:p-6 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#62756E]">
                      <MapPin className="h-3.5 w-3.5 text-[#1B4332]" aria-hidden="true" />
                      <span className="font-semibold text-[#1B4332]">
                        {article.regionName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <span className="font-display text-xl font-bold text-[#9FB2A9]">
                      {article.shortCode}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[26px] font-bold leading-[1.15] text-[#14221E] sm:text-[30px]">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left transition-colors hover:text-[#1B4332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#485C55]">
                    {article.excerpt}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#62756E]">
                    Area: {article.neighborhoods.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF2EF] pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1B4332] transition-colors hover:text-[#143326] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <span>Baca Artikel</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Booking terapis wilayah ${article.regionName} via WhatsApp`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#CFEAD9] bg-[#EAF7EF] px-3 py-1.5 text-xs font-semibold text-[#0E7A3E] transition-colors hover:bg-[#DCF1E4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
                  >
                    <WhatsAppIcon variant="emblem" className="h-4 w-4 shrink-0" />
                    <span>Booking {article.shortCode}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
