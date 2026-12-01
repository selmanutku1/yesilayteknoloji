import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Cloud,
  Code2,
  Compass,
  FolderKanban,
  Globe,
  Network,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  INSTITUTIONAL_STANDARDS,
  PROJECTS,
  SERVICES,
  ServiceIconKey,
  ServiceItem,
} from '../data/siteData';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBackHome: () => void;
  onOpenAllServices: () => void;
  onOpenService: (serviceId: string) => void;
  onOpenProduct: (productId: string) => void;
  onRequestProposal: (subject: string) => void;
}

const DELIVERY_PHASES = [
  {
    step: '01',
    title: 'Analiz ve Teknik Keşif',
    detail: 'Kurumsal hedefler, mevcut sistem envanteri, güvenlik gereksinimleri ve başarı ölçütleri netleştirilir.',
  },
  {
    step: '02',
    title: 'Mimari Tasarım ve Planlama',
    detail: 'Ölçeklenebilir yazılım/altyapı mimarisi, veri akışları, arayüz prototipleri ve sprint takvimi oluşturulur.',
  },
  {
    step: '03',
    title: 'Çevik Geliştirme ve Güvenlik Testleri',
    detail: 'Otomatik testler, kod incelemeleri, performans yük testleri ve KVKK/ISO 27001 güvenlik kontrolleri uygulanır.',
  },
  {
    step: '04',
    title: 'Canlıya Alım ve Sürekli Destek',
    detail: 'Kesintisiz geçiş, kullanıcı eğitimleri, 7/24 izleme ve sürekli iyileştirme döngüsü devreye alınır.',
  },
];

const ServiceHeroIcon: React.FC<{ iconKey: ServiceIconKey }> = ({ iconKey }) => {
  const cls = 'h-7 w-7 text-[#22E575]';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'mobile':
      return <Smartphone className={cls} />;
    case 'integration':
      return <Network className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'analytics':
      return <BarChart3 className={cls} />;
    case 'project':
      return <FolderKanban className={cls} />;
    case 'governance':
      return <Compass className={cls} />;
  }
};

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onBackHome,
  onOpenAllServices,
  onOpenService,
  onOpenProduct,
  onRequestProposal,
}) => {
  const currentIndex = SERVICES.findIndex((s) => s.id === service.id);
  const prevService = SERVICES[(currentIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];

  // Pick 3 relevant flagship products to showcase alongside this service
  const relatedProducts = PROJECTS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Dedicated Service Hero Banner with Tech Architecture Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-22">
        <PageHeaderSilhouette variant="services" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Sayfa yolu" className="flex flex-wrap items-center gap-2 text-[12.5px] text-emerald-100/75 sm:text-[13px]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-medium text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Anasayfa</span>
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onOpenAllServices}
              className="font-medium text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
            >
              Hizmetlerimiz
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#22E575]">{service.title}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-7 sm:mt-8 sm:gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#22E575]/25 bg-[#22E575]/10 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <ServiceHeroIcon iconKey={service.iconKey} />
                </span>
                <span className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] tabular-nums sm:text-[12.5px] sm:tracking-[0.18em]">
                  {service.number}. HİZMET KATEGORİSİ
                </span>
              </div>

              <h1 className="mt-4 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:mt-5 sm:text-[44px] lg:text-[50px] [text-wrap:balance]">
                {service.title}
              </h1>
              <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/90 sm:mt-4 sm:text-[17px] sm:leading-[1.7]">
                {service.tagline}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => onRequestProposal(service.title)}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-7 py-3.5 text-[14.5px] font-bold text-[#04241C] transition-all duration-150 hover:bg-[#38EE86] whitespace-nowrap shrink-0 sm:w-auto sm:text-[15px] cursor-pointer"
                >
                  <span>Teklif ve Keşif Talep Et</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={onOpenAllServices}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:border-[#22E575] hover:text-[#22E575] whitespace-nowrap shrink-0 sm:w-auto sm:text-[14.5px] cursor-pointer"
                >
                  <span>Tüm Hizmetleri Gör</span>
                </button>
              </div>
            </div>

            {/* Quantified Impact Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm sm:rounded-3xl sm:p-7">
                <div className="text-[11.5px] font-semibold tracking-[0.14em] text-[#22E575] sm:text-[12px]">
                  ÖLÇÜLEN ETKİ
                </div>
                <div className="mt-2 font-display text-[36px] font-extrabold leading-none text-white tabular-nums sm:text-[44px]">
                  {service.impactMetric}
                </div>
                <p className="mt-2.5 text-[14px] leading-relaxed text-emerald-100/80 sm:mt-3 sm:text-[14.5px]">
                  {service.impactContext}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Capability Scope & Deliverables */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[13px]">
                ÇÖZÜM YAKLAŞIMIMIZ
              </p>
              <h2 className="mt-2.5 font-display text-[25px] font-extrabold leading-tight text-[#0D211B] sm:mt-3 sm:text-[34px]">
                {service.title} kapsamında neler sunuyoruz?
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.72] text-[#455B53] sm:mt-4 sm:text-[16px] sm:leading-[1.75]">
                {service.description}
              </p>

              <div className="mt-9">
                <h3 className="text-[13px] font-bold tracking-[0.08em] text-[#0D211B]">
                  TEMEL YETKİNLİKLER VE KAPSAM
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="interactive-subtile flex items-start gap-3.5 rounded-2xl border border-emerald-950/8 bg-[#FAFDFB] p-4 text-[15px] font-medium text-[#17322A]"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E3F6EA] text-[#0E7A43]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Deliverables + Engineering Standards */}
            <div className="space-y-5 sm:space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-emerald-950/10 bg-[#F6FAF7] p-5 sm:rounded-3xl sm:p-7">
                <p className="text-[12px] font-bold tracking-[0.12em] text-[#0E7A43]">
                  TESLİM EDİLEN ÇIKTILAR
                </p>
                <h3 className="mt-2 font-display text-[19px] font-bold text-[#0D211B] sm:text-[21px]">
                  Proje Çıktı Paketi
                </h3>
                <ul className="mt-4 divide-y divide-emerald-950/8 sm:mt-5">
                  {service.deliverables.map((deliv, i) => (
                    <li
                      key={deliv}
                      className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 text-[14.5px] font-semibold text-[#0D211B] sm:text-[15px]"
                    >
                      <span>{deliv}</span>
                      <span className="text-[12px] font-bold text-[#0E7A43] tabular-nums">
                        0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#04241C] p-5 text-white sm:rounded-3xl sm:p-7">
                <p className="text-[12px] font-semibold tracking-[0.14em] text-[#22E575]">
                  KALİTE VE GÜVENLİK GÜVENCESİ
                </p>
                <div className="mt-4 divide-y divide-white/10">
                  {INSTITUTIONAL_STANDARDS.slice(0, 3).map((std) => (
                    <div key={std.code} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-[15px] font-bold text-white">
                          {std.title}
                        </span>
                        <span className="font-display text-[14px] font-extrabold text-[#22E575] tabular-nums">
                          {std.code}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-emerald-100/75">{std.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Methodology */}
      <section className="border-y border-emerald-950/6 bg-[#F6FAF7] py-12 sm:py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[13px]">
              ÇALIŞMA METODOLOJİMİZ
            </p>
            <h2 className="mt-2 font-display text-[25px] font-extrabold text-[#0D211B] sm:text-[34px]">
              Dört adımda öngörülebilir teslimat
            </h2>
          </div>

          <div className="interactive-spotlight-grid mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {DELIVERY_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="interactive-spotlight-card group rounded-[22px] border border-emerald-950/8 bg-white p-5 sm:p-6"
              >
                <div className="font-display text-[22px] font-extrabold text-[#0E7A43] tabular-nums sm:text-[24px]">
                  {phase.step}
                </div>
                <h3 className="mt-3 font-display text-[17px] font-bold text-[#0D211B] transition-colors group-hover:text-[#085E33]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4C625A]">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products + Sibling Services Navigation */}
      <section className="bg-white py-12 sm:py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
                BU YETKİNLİKLE GELİŞTİRİLEN ÜRÜNLERDEN BAZILARI
              </p>
              <h2 className="mt-2 font-display text-[24px] font-extrabold text-[#0D211B] sm:text-[26px]">
                Öne Çıkan Ürünlerimiz
              </h2>
            </div>
          </div>

          <div className="interactive-spotlight-grid mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {relatedProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                data-no-magnet
                onClick={() => onOpenProduct(product.id)}
                className="interactive-spotlight-card group flex flex-col justify-between rounded-[22px] border border-emerald-950/10 bg-[#FAFDFB] p-5 text-left hover:bg-white sm:p-6 cursor-pointer"
              >
                <div>
                  <div className="text-[12px] font-semibold text-[#0E7A43]">
                    {product.category} · {product.year}
                  </div>
                  <div className="mt-2 font-display text-[18px] font-bold text-[#0D211B] group-hover:text-[#085E33]">
                    {product.title}
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4C625A]">
                    {product.metricDetail}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0E7A43]">
                  <span>Ürün Sayfasını Aç</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>

          {/* Prev / Next Service Navigation */}
          <div className="mt-10 grid grid-cols-1 gap-3.5 border-t border-emerald-950/10 pt-8 sm:mt-14 sm:grid-cols-2 sm:gap-4 sm:pt-10">
            <button
              type="button"
              onClick={() => onOpenService(prevService.id)}
              className="group flex items-center gap-3.5 rounded-2xl border border-emerald-950/10 bg-[#F7FAF8] p-4 text-left transition-colors hover:border-[#0E7A43]/40 hover:bg-white sm:gap-4 sm:p-5 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-[#0E7A43] transition-transform group-hover:-translate-x-1" />
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-[#5B7068]">Önceki Hizmet</div>
                <div className="truncate font-display text-[15px] font-bold text-[#0D211B] sm:text-[16px]">
                  {prevService.number}. {prevService.title}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenService(nextService.id)}
              className="group flex items-center justify-end gap-3.5 rounded-2xl border border-emerald-950/10 bg-[#F7FAF8] p-4 text-right transition-colors hover:border-[#0E7A43]/40 hover:bg-white sm:gap-4 sm:p-5 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-[#5B7068]">Sonraki Hizmet</div>
                <div className="truncate font-display text-[15px] font-bold text-[#0D211B] sm:text-[16px]">
                  {nextService.number}. {nextService.title}
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#0E7A43] transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
