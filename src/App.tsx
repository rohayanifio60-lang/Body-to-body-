import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArticleReaderSheet } from './components/ArticleReaderSheet';
import { BookingSection } from './components/BookingSection';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RegionsArticlesSection } from './components/RegionsArticlesSection';
import { SafeImage } from './components/SafeImage';
import { ServiceCard } from './components/ServiceCard';
import { ServiceDetailSheet } from './components/ServiceDetailSheet';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { HERO_IMAGE, REGION_ARTICLES, SERVICES } from './data/catalog';
import type {
  AppTab,
  RegionArticle,
  RegionId,
  ServiceItem,
} from './types';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from './utils/whatsapp';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('beranda');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [selectedRegionFilter, setSelectedRegionFilter] =
    useState<RegionId>('all');
  const [articleSearch, setArticleSearch] = useState('');
  const [readingArticle, setReadingArticle] = useState<RegionArticle | null>(
    null
  );
  const [bookingServiceName, setBookingServiceName] = useState<
    string | undefined
  >(undefined);
  const [bookingRegionName, setBookingRegionName] = useState<
    string | undefined
  >(undefined);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: AppTab) => {
    setActiveTab(tab);
    scrollToTop();
  };

  const handleRequestBookingFormFromService = (serviceName: string) => {
    setBookingServiceName(serviceName);
    setActiveTab('booking');
    scrollToTop();
  };

  const handleRequestBookingFormFromRegion = (regionName: string) => {
    setBookingRegionName(regionName);
    setActiveTab('booking');
    scrollToTop();
  };

  const heroWaUrl = buildWhatsAppUrl();

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#14221E] flex flex-col">
      <Header onNavigateHome={() => handleNavigate('beranda')} />

      <main className="flex-1">
        {activeTab === 'beranda' && (
          <>
            {/* Hero Section */}
            <section className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
              <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col justify-between rounded-3xl border border-[#DCE4E0] bg-white p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <p className="text-xs font-medium text-[#62756E]">
                      Layanan 24 jam · Seluruh wilayah Jakarta
                    </p>
                    <h1 className="mt-3 font-display text-[36px] font-bold leading-[1.04] tracking-tight text-[#14221E] sm:text-5xl lg:text-[58px]">
                      Body to Body massage 24 Jam untuk kenyamanan Anda di Jakarta
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#485C55] sm:text-base">
                      Layanan pijat terpercaya dengan terapis profesional untuk wilayah Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara, dan Jakarta Barat. Pemesanan terhubung langsung ke WhatsApp resmi untuk informasi jadwal dan booking terapis.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={heroWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0E7A3E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B6332] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A3E]"
                    >
                      <WhatsAppIcon variant="mono" className="h-5 w-5 shrink-0" />
                      <span>Chat WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleNavigate('layanan')}
                      className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE4E0] bg-white px-5 py-3 text-sm font-medium text-[#14221E] transition-colors hover:bg-[#F2F6F4] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                    >
                      <span>Lihat Layanan</span>
                      <ArrowRight className="h-4 w-4 text-[#485C55]" />
                    </button>
                  </div>
                </div>

                <div className="relative min-h-[260px] overflow-hidden rounded-3xl border border-[#DCE4E0] bg-[#EDF2EF] lg:col-span-6 lg:min-h-[420px]">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt="Suasana ruang spa modern tenang untuk layanan Body to Body massage di Jakarta"
                    fallbackTitle="Body to Body massage"
                    className="h-full w-full object-cover lg:absolute lg:inset-0"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0E1916]/85 via-[#0E1916]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <p className="text-xs font-medium text-white/85">
                      Body massage · Body Scrub · Vitality · Body to Body
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">
                      Terapis Profesional 24 Jam di Jakarta
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Strip (4 columns below hero) */}
              <div className="mt-6 grid grid-cols-2 divide-x divide-y divide-[#DCE4E0] overflow-hidden rounded-2xl border border-[#DCE4E0] bg-white md:grid-cols-4 md:divide-y-0">
                <div className="p-4 sm:p-5">
                  <p className="text-lg font-bold tabular-nums text-[#14221E] sm:text-xl">
                    24 Jam
                  </p>
                  <p className="mt-0.5 text-xs text-[#62756E] sm:text-sm">
                    Aktif setiap hari
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-lg font-bold tabular-nums text-[#14221E] sm:text-xl">
                    5 Wilayah
                  </p>
                  <p className="mt-0.5 text-xs text-[#62756E] sm:text-sm">
                    Seluruh area Jakarta
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-lg font-bold tabular-nums text-[#14221E] sm:text-xl">
                    4 Layanan
                  </p>
                  <p className="mt-0.5 text-xs text-[#62756E] sm:text-sm">
                    Terapis profesional
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-lg font-bold text-[#14221E] sm:text-xl">
                    Via WhatsApp
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-[#62756E] sm:text-sm">
                    {WHATSAPP_DISPLAY_NUMBER}
                  </p>
                </div>
              </div>
            </section>

            {/* Services Grid */}
            <section
              aria-labelledby="services-heading"
              className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-[#62756E]">
                    Pilihan perawatan unggulan
                  </p>
                  <h2
                    id="services-heading"
                    className="mt-2 font-display text-3xl font-bold leading-tight text-[#14221E] sm:text-[42px]"
                  >
                    Layanan Massage Pilihan
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('layanan')}
                  className="inline-flex min-h-[40px] w-fit items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#143326]"
                >
                  <span>Buka Menu Layanan</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {SERVICES.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onOpenDetail={setSelectedService}
                  />
                ))}
              </div>
            </section>

            {/* Regions & Articles */}
            <div className="border-t border-[#DCE4E0] bg-[#EFF3F1]/60">
              <RegionsArticlesSection
                articles={REGION_ARTICLES}
                selectedRegion={selectedRegionFilter}
                searchQuery={articleSearch}
                onSelectRegion={setSelectedRegionFilter}
                onSearchChange={setArticleSearch}
                onOpenArticle={setReadingArticle}
              />
            </div>

            {/* Direct WhatsApp Booking Builder */}
            <BookingSection
              initialServiceName={bookingServiceName}
              initialRegionName={bookingRegionName}
            />
          </>
        )}

        {activeTab === 'layanan' && (
          <section
            aria-labelledby="all-services-heading"
            className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#62756E]">
                Katalog layanan · Tersedia 24 jam
              </p>
              <h1
                id="all-services-heading"
                className="mt-2 font-display text-4xl font-bold leading-tight text-[#14221E] sm:text-5xl"
              >
                Layanan Massage 24 Jam
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#485C55] sm:text-base">
                Pilih layanan sesuai kebutuhan relaksasi Anda. Seluruh informasi pemesanan dan ketersediaan terapis terhubung langsung ke WhatsApp resmi {WHATSAPP_DISPLAY_NUMBER}.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onOpenDetail={setSelectedService}
                />
              ))}
            </div>
          </section>
        )}

        {(activeTab === 'wilayah' || activeTab === 'artikel') && (
          <RegionsArticlesSection
            articles={REGION_ARTICLES}
            selectedRegion={selectedRegionFilter}
            searchQuery={articleSearch}
            onSelectRegion={setSelectedRegionFilter}
            onSearchChange={setArticleSearch}
            onOpenArticle={setReadingArticle}
            headingTitle={
              activeTab === 'wilayah'
                ? 'Cakupan Wilayah Jakarta 24 Jam'
                : 'Artikel Massage Seluruh Jakarta'
            }
            headingSubtitle={
              activeTab === 'wilayah'
                ? 'Kami menjangkau Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara, dan Jakarta Barat dengan terapis profesional.'
                : 'Baca panduan lengkap layanan massage 24 jam di tiap wilayah Jakarta dan hubungi WhatsApp resmi untuk booking.'
            }
          />
        )}

        {activeTab === 'booking' && (
          <BookingSection
            initialServiceName={bookingServiceName}
            initialRegionName={bookingRegionName}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <BottomNav activeTab={activeTab} onNavigate={handleNavigate} />

      <ServiceDetailSheet
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestBookingForm={handleRequestBookingFormFromService}
      />

      <ArticleReaderSheet
        article={readingArticle}
        onClose={() => setReadingArticle(null)}
        onBookRegion={handleRequestBookingFormFromRegion}
      />
    </div>
  );
}
