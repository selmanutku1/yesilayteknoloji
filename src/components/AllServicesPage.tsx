import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Cloud,
  Code2,
  Compass,
  FolderKanban,
  Globe,
  Network,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { PROJECTS, SERVICES, ServiceIconKey } from '../data/siteData';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';
import { ProjectVisualBanner, StorePlatformIcon } from './ProductVisuals';

interface AllServicesPageProps {
  onBackHome: () => void;
  onOpenService: (serviceId: string) => void;
  onOpenProduct: (productId: string) => void;
  onRequestProposal: (subject: string) => void;
}

const ServiceIcon: React.FC<{ iconKey: ServiceIconKey }> = ({ iconKey }) => {
  const cls = 'h-5 w-5 text-[#0E7A43]';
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

export const AllServicesPage: React.FC<AllServicesPageProps> = ({
  onBackHome,
  onOpenService,
  onOpenProduct,
  onRequestProposal,
}) => {
  return (
    <div className="bg-white">
      {/* Dark Emerald Page Header with Cloud & Tech Architecture Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <PageHeaderSilhouette variant="services" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-emerald-100/75 sm:text-[13px]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-medium text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Anasayfa</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#22E575]">Tüm Hizmetler</span>
          </div>

          <div className="mt-5 max-w-3xl sm:mt-6">
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12.5px] sm:tracking-[0.18em]">
              YEŞİLAY TEKNOLOJİ A.Ş. · HİZMET KATALOĞU
            </p>
            <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:mt-3 sm:text-[42px] lg:text-[48px] [text-wrap:balance]">
              Tüm Hizmetlerimiz ve Dijital Ürün Ekosistemimiz
            </h1>
            <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/85 sm:mt-4 sm:text-[16.5px] sm:leading-[1.7]">
              Yazılım mühendisliğinden siber güvenliğe, bulut altyapılarından BT yönetişimine kadar 9 uzmanlık alanında uçtan uca kurumsal çözümler sunuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* All 9 Services Grid */}
      <section className="bg-[#F6FAF7] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
                9 UZMANLIK ALANI
              </p>
              <h2 className="mt-2 font-display text-[25px] font-extrabold text-[#0D211B] sm:text-[34px]">
                Hizmet Kategorilerimiz
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onRequestProposal('Genel Hizmet ve Kurumsal Çözümler')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04241C] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#0B4B36] whitespace-nowrap shrink-0 sm:w-auto cursor-pointer"
            >
              <span>Kurumsal Teklif Al</span>
              <ArrowRight className="h-4 w-4 text-[#22E575]" />
            </button>
          </div>

          <div className="interactive-spotlight-grid mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="interactive-spotlight-card group flex flex-col justify-between rounded-[22px] border border-emerald-950/10 bg-white p-5 sm:rounded-[24px] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="interactive-icon-badge flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECF7F0] text-[#0E7A43]">
                      <ServiceIcon iconKey={service.iconKey} />
                    </span>
                    <span className="font-display text-[13px] font-bold text-[#0E7A43]/75 tabular-nums">
                      {service.number} · {service.impactMetric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[20px] font-bold text-[#0D211B] group-hover:text-[#085E33] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4C625A]">
                    {service.tagline}
                  </p>
                </div>

                <div className="mt-6 border-t border-emerald-950/8 pt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenService(service.id)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] cursor-pointer"
                  >
                    <span>Hizmet Sayfasını Aç</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All 6 Flagship Products Directory */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
              ÜRÜNLERİMİZ
            </p>
            <h2 className="mt-2 font-display text-[25px] font-extrabold text-[#0D211B] sm:text-[34px]">
              Yeşilay Teknoloji Ürün Ailesi
            </h2>
          </div>

          <div className="interactive-spotlight-grid mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((product) => (
              <article
                key={product.id}
                className="interactive-spotlight-card group flex flex-col overflow-hidden rounded-[22px] border border-emerald-950/10 bg-white"
              >
                <ProjectVisualBanner
                  theme={product.visualTheme}
                  imageUrl={product.imageUrl}
                  alt={product.title}
                />

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#536860]">
                      <span className="font-semibold text-[#0E7A43]">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-[19px] font-bold text-[#0D211B] group-hover:text-[#085E33]">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#4C625A]">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-emerald-950/8 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {product.downloadLinks.map((link) => (
                        <a
                          key={`all-${product.id}-${link.platform}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/dl inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/12 bg-[#F5FAF7] px-2.5 py-1.5 text-[12px] font-semibold text-[#0D211B] transition-all duration-150 hover:border-[#04241C] hover:bg-[#04241C] hover:text-white whitespace-nowrap shrink-0"
                        >
                          <span className="text-[#0E7A43] group-hover/dl:text-[#22E575]">
                            <StorePlatformIcon platform={link.platform} />
                          </span>
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0E7A43] hover:text-[#04241C] cursor-pointer"
                    >
                      <span>Ürün Sayfasına Git</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
