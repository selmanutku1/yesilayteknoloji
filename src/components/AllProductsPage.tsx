import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import turkeyBysMap from '../assets/images/turkey_bys_transparent.png';
import { PROJECTS } from '../data/siteData';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';
import { ProjectVisualBanner, StorePlatformIcon } from './ProductVisuals';

interface AllProductsPageProps {
  onBackHome: () => void;
  onOpenProduct: (productId: string) => void;
  onRequestDemo: (subject: string) => void;
}

interface CollageTileConfig {
  theme: (typeof PROJECTS)[number]['visualTheme'];
  colClass: string;
  heightClass: string;
  bgClass: string;
  imgClass: string;
  overrideImageUrl?: string;
  ambientGlow?: boolean;
}

const COLLAGE_TILES: CollageTileConfig[] = [
  {
    theme: 'gonulluyuz',
    colClass: 'col-span-7',
    heightClass: 'h-[126px] sm:h-[184px]',
    bgClass: 'bg-[#09342B]',
    imgClass: 'object-contain object-center px-2 py-1.5 sm:px-3 sm:py-2',
  },
  {
    theme: 'birakabilirsin',
    colClass: 'col-span-5',
    heightClass: 'h-[126px] sm:h-[184px]',
    bgClass: 'bg-white',
    imgClass: 'object-cover object-center',
  },
  {
    theme: 'dedektor',
    colClass: 'col-span-4',
    heightClass: 'h-[96px] sm:h-[144px]',
    bgClass: 'bg-[#126839]',
    imgClass: 'object-cover object-center',
  },
  {
    theme: 'yanimda',
    colClass: 'col-span-4',
    heightClass: 'h-[96px] sm:h-[144px]',
    bgClass: 'bg-white',
    imgClass: 'object-contain p-2 sm:p-4',
  },
  {
    theme: 'bys',
    colClass: 'col-span-4',
    heightClass: 'h-[96px] sm:h-[144px]',
    bgClass: 'bg-[#03241B]',
    imgClass: 'object-contain p-1.5 sm:p-2',
    overrideImageUrl: turkeyBysMap,
    ambientGlow: true,
  },
];

export const AllProductsPage: React.FC<AllProductsPageProps> = ({
  onBackHome,
  onOpenProduct,
  onRequestDemo,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [autoIndex, setAutoIndex] = useState<number>(0);

  const collageItems = COLLAGE_TILES.map((tile) => ({
    ...tile,
    product: PROJECTS.find((item) => item.visualTheme === tile.theme),
  })).filter(
    (item): item is CollageTileConfig & { product: (typeof PROJECTS)[number] } =>
      Boolean(item.product)
  );

  useEffect(() => {
    if (hoveredIndex !== null || collageItems.length === 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % collageItems.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [hoveredIndex, collageItems.length]);

  const activeIndex = hoveredIndex ?? autoIndex;
  const activeItem = collageItems[activeIndex];

  return (
    <div className="bg-white">
      {/* Dark Emerald Page Header with Corporate 5-Panel Dynamic Bento Collage */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-10 text-white sm:pt-30 sm:pb-14 lg:pt-34 lg:pb-16">
        <PageHeaderSilhouette variant="services" subtle />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Sayfa yolu"
            className="flex flex-wrap items-center gap-2 text-[12.5px] text-emerald-100/75 sm:text-[13px]"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-medium text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Anasayfa</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#22E575]">Ürünlerimiz</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & Primary CTA */}
            <div className="lg:col-span-6">
              <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12.5px] sm:tracking-[0.18em]">
                YEŞİLAY TEKNOLOJİ A.Ş. · ÜRÜN AİLESİ
              </p>
              <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:mt-3 sm:text-[42px] lg:text-[46px] [text-wrap:balance]">
                Tüm Ürünlerimiz ve Dijital Platformlarımız
              </h1>
              <p className="mt-3.5 max-w-xl text-[15px] leading-[1.68] text-emerald-50/85 sm:mt-4 sm:text-[16px] sm:leading-[1.7]">
                Sağlıklı yaşam, gönüllülük, danışmanlık ve kurumsal yönetim süreçleri için geliştirdiğimiz mobil uygulamaları ve web platformlarını keşfedin.
              </p>

              <div className="mt-6 sm:mt-7">
                <button
                  type="button"
                  onClick={() => onRequestDemo('Ürünlerimiz Hakkında Kurumsal Bilgi')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-7 py-3.5 text-[14.5px] font-bold text-[#04241C] shadow-[0_10px_28px_rgba(34,229,117,0.28)] transition-colors hover:bg-[#38EE86] whitespace-nowrap shrink-0 sm:w-auto cursor-pointer"
                >
                  <span>Kurumsal Bilgi Talep Et</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Corporate 5-Panel Dynamic Product Bento Collage */}
            <div className="flex flex-col items-center lg:col-span-6 lg:items-end">
              <div className="relative w-full max-w-[540px]">
                {/* Ambient Emerald Depth Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[30px] bg-[radial-gradient(ellipse_at_60%_40%,rgba(34,229,117,0.18)_0%,rgba(4,36,28,0)_72%)] blur-2xl"
                />

                {/* Architectural Framed Bento Container */}
                <div className="relative rounded-[20px] border border-emerald-300/15 bg-[#062B21]/80 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.34)] backdrop-blur-sm sm:rounded-[24px] sm:p-3">
                  <div className="grid grid-cols-12 gap-2 sm:gap-2.5">
                    {collageItems.map((item, idx) => {
                      const src = item.overrideImageUrl ?? item.product.imageUrl;
                      const isFocused = activeIndex === idx;
                      const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;

                      return (
                        <button
                          key={item.product.id}
                          type="button"
                          data-no-magnet
                          onPointerEnter={(e) => {
                            if (e.pointerType !== 'mouse') return;
                            setHoveredIndex(idx);
                            setAutoIndex(idx);
                          }}
                          onPointerLeave={(e) => {
                            if (e.pointerType !== 'mouse') return;
                            setHoveredIndex(null);
                          }}
                          onFocus={() => {
                            setHoveredIndex(idx);
                            setAutoIndex(idx);
                          }}
                          onBlur={() => setHoveredIndex(null)}
                          onClick={() => onOpenProduct(item.product.id)}
                          aria-label={`${item.product.title} ürün sayfasını aç`}
                          className={`group/bento relative overflow-hidden rounded-[12px] border transition-all duration-300 sm:rounded-[15px] ${item.colClass} ${item.heightClass} ${item.bgClass} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] ${
                            isFocused
                              ? '-translate-y-0.5 border-[#22E575]/80 shadow-[0_12px_28px_rgba(4,36,28,0.45),0_0_0_1px_rgba(34,229,117,0.28)]'
                              : 'border-white/10 hover:border-emerald-300/40'
                          } ${isDimmed ? 'opacity-65' : 'opacity-100'}`}
                        >
                          {item.ambientGlow && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,229,117,0.22)_0%,transparent_72%)]"
                            />
                          )}

                          <img
                            src={src}
                            alt={item.product.title}
                            referrerPolicy="no-referrer"
                            className={`relative h-full w-full ${item.imgClass} transition-transform duration-300 ${
                              isFocused
                                ? item.theme === 'gonulluyuz'
                                  ? 'scale-[1.03]'
                                  : 'scale-[1.06]'
                                : 'scale-100'
                            }`}
                          />

                          {/* Bottom Gradient Reveal on Active / Hovered Tile */}
                          <div
                            className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-[#031B15]/92 via-[#031B15]/55 to-transparent px-3 pt-7 pb-2.5 text-left transition-opacity duration-200 ${
                              isFocused ? 'opacity-100' : 'opacity-0'
                            }`}
                          >
                            <span className="truncate font-display text-[12px] font-bold tracking-[0.01em] text-white">
                              {item.product.title}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#22E575]" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Minimal Corporate Focus Bar & Interactive Slide Indicators */}
                  <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
                    {activeItem ? (
                      <button
                        type="button"
                        onClick={() => onOpenProduct(activeItem.product.id)}
                        className="group/bar inline-flex min-w-0 items-center gap-2 text-left text-[12px] text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
                      >
                        <span className="truncate font-semibold text-white group-hover/bar:text-[#22E575]">
                          {activeItem.product.title}
                        </span>
                        <span aria-hidden="true" className="text-emerald-300/40">
                          ·
                        </span>
                        <span className="truncate text-[11.5px] text-emerald-200/70">
                          {activeItem.product.category}
                        </span>
                      </button>
                    ) : (
                      <span />
                    )}

                    <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Ürün vitrini seçici">
                      {collageItems.map((item, idx) => {
                        const isActive = activeIndex === idx;
                        return (
                          <button
                            key={`dot-${item.product.id}`}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`${item.product.title} vitrinini odakla`}
                            onClick={() => {
                              setAutoIndex(idx);
                              setHoveredIndex(null);
                            }}
                            onPointerEnter={(e) => {
                              if (e.pointerType === 'mouse') setAutoIndex(idx);
                            }}
                            className={`h-2 rounded-full transition-all duration-200 sm:h-1.5 cursor-pointer ${
                              isActive
                                ? 'w-5 bg-[#22E575]'
                                : 'w-2 bg-emerald-200/25 hover:bg-emerald-200/55 sm:w-1.5'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-[#F6FAF7] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
              ÜRÜN KATALOĞUMUZ
            </p>
            <h2 className="mt-2 font-display text-[25px] font-extrabold text-[#0D211B] sm:text-[34px]">
              Dijital Ürün Kataloğu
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

                    <h3 className="mt-2.5 font-display text-[20px] font-bold leading-snug text-[#0D211B] transition-colors group-hover:text-[#085E33]">
                      {product.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4C625A]">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-emerald-950/8 pt-4">
                    <div className="text-[11px] font-semibold tracking-[0.08em] text-[#5B7068]">
                      UYGULAMA VE ERİŞİM BAĞLANTILARI
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {product.downloadLinks.map((link) => (
                        <a
                          key={`products-page-${product.id}-${link.platform}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${product.title} — ${link.label} bağlantısını aç`}
                          className="group/dl inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/12 bg-[#F5FAF7] px-2.5 py-1.5 text-[12px] font-semibold text-[#0D211B] transition-all duration-150 hover:border-[#04241C] hover:bg-[#04241C] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43]"
                        >
                          <span className="text-[#0E7A43] transition-colors group-hover/dl:text-[#22E575]">
                            <StorePlatformIcon platform={link.platform} />
                          </span>
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] rounded-sm"
                    >
                      <span>Ürün Detayını İncele</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
