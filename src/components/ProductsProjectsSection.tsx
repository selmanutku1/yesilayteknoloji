import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { ProjectVisualBanner, StorePlatformIcon } from './ProductVisuals';

interface ProductsProjectsSectionProps {
  onOpenProductPage: (productId: string) => void;
}

export const ProductsProjectsSection: React.FC<ProductsProjectsSectionProps> = ({
  onOpenProductPage,
}) => {
  return (
    <section id="projeler" className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[13px]">
            ÜRÜNLERİMİZ VE PROJELERİMİZ
          </p>
          <h2 className="mt-2.5 font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D211B] sm:mt-3 sm:text-[40px] [text-wrap:balance]">
            Toplumsal etki üreten canlı dijital platformlar
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="interactive-spotlight-grid mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="interactive-spotlight-card group flex flex-col overflow-hidden rounded-[22px] border border-emerald-950/10 bg-white"
            >
              <ProjectVisualBanner
                theme={project.visualTheme}
                imageUrl={project.imageUrl}
                alt={project.title}
              />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#536860]">
                    <span className="text-[#0E7A43] font-semibold">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[19px] font-bold leading-snug text-[#0D211B] group-hover:text-[#085E33] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4C625A]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-emerald-950/8 pt-4">
                  {/* App Store / Google Play / AppGallery / Web Download Links */}
                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.08em] text-[#5B7068]">
                      UYGULAMA VE ERİŞİM BAĞLANTILARI
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {project.downloadLinks.map((link) => (
                        <a
                          key={`${project.id}-${link.platform}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} — ${link.label} bağlantısını aç`}
                          className="group/dl inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/12 bg-[#F5FAF7] px-2.5 py-1.5 text-[12px] font-semibold text-[#0D211B] transition-all duration-150 hover:border-[#04241C] hover:bg-[#04241C] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43]"
                        >
                          <span className="text-[#0E7A43] transition-colors group-hover/dl:text-[#22E575]">
                            <StorePlatformIcon platform={link.platform} />
                          </span>
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProductPage(project.id)}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] rounded-sm"
                  >
                    <span>Ürün Sayfasına Git</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
