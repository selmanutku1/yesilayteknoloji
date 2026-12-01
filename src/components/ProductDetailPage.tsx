import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/siteData';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';
import { ProjectVisualBanner, StorePlatformIcon } from './ProductVisuals';

interface ProductDetailPageProps {
  product: ProjectItem;
  onBackHome: () => void;
  onOpenAllProducts: () => void;
  onOpenProduct: (productId: string) => void;
  onRequestDemo: (productTitle: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBackHome,
  onOpenAllProducts,
  onOpenProduct,
  onRequestDemo,
}) => {
  const otherProducts = PROJECTS.filter((p) => p.id !== product.id);

  return (
    <div className="bg-white">
      {/* Product Hero Section with Subtle Tech Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-22">
        <PageHeaderSilhouette variant="services" subtle />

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
              onClick={onOpenAllProducts}
              className="font-medium text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
            >
              Ürünlerimiz
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#22E575]">{product.title}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-semibold text-[#22E575] sm:text-[13px]">
                <span>{product.category}</span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span className="tabular-nums text-emerald-100/80">{product.year}</span>
              </div>

              <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:mt-3 sm:text-[44px] lg:text-[50px] [text-wrap:balance]">
                {product.title}
              </h1>

              <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/90 sm:mt-4 sm:text-[16.5px] sm:leading-[1.7]">
                {product.summary}
              </p>

              {/* Prominent App Store / Google Play / Web Download Links */}
              <div className="mt-6 sm:mt-8">
                <div className="text-[11px] font-semibold tracking-[0.14em] text-emerald-100/70 sm:text-[11.5px]">
                  UYGULAMAYI İNDİRİN VEYA ERİŞİN
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  {product.downloadLinks.map((link) => (
                    <a
                      key={`hero-${product.id}-${link.platform}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.title} — ${link.label} bağlantısını aç`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13.5px] font-bold text-white backdrop-blur-sm transition-all duration-150 hover:border-[#22E575] hover:bg-[#22E575] hover:text-[#04241C] whitespace-nowrap shrink-0 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[14px]"
                    >
                      <StorePlatformIcon platform={link.platform} className="h-4 w-4" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={`overflow-hidden rounded-2xl shadow-[0_24px_56px_rgba(2,14,10,0.45)] sm:rounded-3xl ${
                  product.visualTheme === 'bys'
                    ? 'border border-[#22E575]/25 bg-[#032018]'
                    : 'border border-white/15'
                }`}
              >
                <ProjectVisualBanner
                  theme={product.visualTheme}
                  imageUrl={product.imageUrl}
                  alt={product.title}
                  interactive={product.visualTheme === 'bys'}
                  className={product.visualTheme === 'bys' ? 'h-60 sm:h-[316px]' : 'h-56 sm:h-72'}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study & Architecture Details */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="space-y-8 sm:space-y-10 lg:col-span-8">
              <div className="interactive-spotlight-grid grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <div className="interactive-spotlight-card rounded-[22px] border border-emerald-950/10 bg-[#FAFDFB] p-5 hover:bg-white sm:rounded-[24px] sm:p-7">
                  <p className="text-[12px] font-bold tracking-[0.12em] text-[#536860]">
                    İHTİYAÇ VE ZORLUK
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#2B423A] sm:mt-3 sm:text-[15.5px] sm:leading-[1.72]">
                    {product.problem}
                  </p>
                </div>

                <div className="interactive-spotlight-card rounded-[22px] border border-emerald-950/10 bg-[#FAFDFB] p-5 hover:bg-white sm:rounded-[24px] sm:p-7">
                  <p className="text-[12px] font-bold tracking-[0.12em] text-[#0E7A43]">
                    GELİŞTİRİLEN ÇÖZÜM
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#2B423A] sm:mt-3 sm:text-[15.5px] sm:leading-[1.72]">
                    {product.solution}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-bold tracking-[0.12em] text-[#0E7A43] sm:text-[12.5px]">
                  ÖLÇÜLEN ETKİ VE KAZANIMLAR
                </p>
                <h2 className="mt-2 font-display text-[23px] font-extrabold text-[#0D211B] sm:text-[26px]">
                  Sahada kanıtlanmış sonuçlar
                </h2>
                <ul className="mt-5 space-y-3">
                  {product.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="interactive-subtile flex items-start gap-3.5 rounded-2xl border border-emerald-950/8 bg-[#FAFDFB] p-4 text-[14.5px] font-medium text-[#17322A] sm:text-[15px]"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E3F6EA] text-[#0E7A43]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-emerald-950/10 bg-[#F6FAF7] p-5 sm:rounded-3xl sm:p-7">
                <div className="text-[12px] font-bold tracking-[0.12em] text-[#5B7068]">
                  ÜRÜN KAPSAMI
                </div>
                <div className="mt-2 font-display text-[20px] font-extrabold text-[#04241C]">
                  {product.category}
                </div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4C625A]">
                  {product.metricDetail}
                </p>

                <div className="mt-6 border-t border-emerald-950/10 pt-5">
                  <div className="text-[12px] font-bold tracking-[0.1em] text-[#5B7068]">
                    TEKNOLOJİ YIĞINI
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[14px] font-semibold text-[#0D211B]">
                    {product.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < product.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-[#0E7A43]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-emerald-950/10 pt-6">
                  <button
                    type="button"
                    onClick={() => onRequestDemo(product.title)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04241C] px-6 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0B4B36] cursor-pointer"
                  >
                    <span>Kurumsal Bilgi & Demo Talep Et</span>
                    <ArrowRight className="h-4 w-4 text-[#22E575]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Products Directory */}
      <section className="border-t border-emerald-950/8 bg-[#F6FAF7] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
            YEŞİLAY TEKNOLOJİ ÜRÜN AİLESİ
          </p>
          <h2 className="mt-2 font-display text-[23px] font-extrabold text-[#0D211B] sm:text-[26px]">
            Diğer Ürünlerimizi Keşfedin
          </h2>

          <div className="interactive-spotlight-grid mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
            {otherProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                data-no-magnet
                onClick={() => onOpenProduct(item.id)}
                className="interactive-spotlight-card group flex flex-col justify-between rounded-[20px] border border-emerald-950/10 bg-white p-5 text-left cursor-pointer"
              >
                <div>
                  <div className="text-[11.5px] font-semibold text-[#0E7A43]">
                    {item.category}
                  </div>
                  <div className="mt-1.5 font-display text-[15.5px] font-bold text-[#0D211B] group-hover:text-[#085E33]">
                    {item.title}
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#0E7A43]">
                  <span>İncele</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
