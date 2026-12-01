import React from 'react';
import {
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
import { SERVICES, ServiceIconKey } from '../data/siteData';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (id: string) => void;
  onOpenServicePage: (id: string) => void;
  onRequestProposal: (serviceTitle: string) => void;
}

const ServiceIcon: React.FC<{ iconKey: ServiceIconKey; active?: boolean }> = ({
  iconKey,
  active,
}) => {
  const cls = `h-4.5 w-4.5 ${active ? 'text-[#04241C]' : 'text-[#0E7A43]'}`;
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

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedServiceId,
  onSelectService,
  onOpenServicePage,
  onRequestProposal,
}) => {
  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  return (
    <section
      id="hizmetlerimiz"
      className="border-y border-emerald-950/6 bg-[#F6FAF7] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:gap-6 lg:flex-row lg:items-end lg:text-left">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[13px]">
              HİZMETLERİMİZ VE YETKİNLİKLERİMİZ
            </p>
            <h2 className="mt-2.5 font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D211B] sm:mt-3 sm:text-[40px] [text-wrap:balance]">
              Kurumunuzun dijital yolculuğu için uçtan uca mühendislik çözümleri
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#4C625A] sm:text-[15.5px]">
            Yazılım geliştirmeden siber güvenliğe, bulut altyapılarından BT yönetişimine kadar 9 uzmanlık alanında ölçülebilir değer üretiyoruz.
          </p>
        </div>

        {/* Interactive Asymmetric Capability Explorer */}
        <div className="mt-8 rounded-[24px] border border-emerald-950/8 bg-[#EEF7F1]/75 p-3 sm:mt-12 sm:rounded-[30px] sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Mobile 2-Col / Tablet 3-Col Clean Grid / Desktop Left 5-Col Vertical Selector */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-2">
              {SERVICES.map((service, idx) => {
                const isSelected = service.id === activeService.id;
                const isLastOdd = idx === SERVICES.length - 1;
                return (
                  <button
                    key={service.id}
                    type="button"
                    data-no-magnet
                    onClick={() => onSelectService(service.id)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') onSelectService(service.id);
                    }}
                    aria-pressed={isSelected}
                    className={`group flex flex-col justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] lg:w-full lg:flex-row lg:items-center lg:gap-3 lg:px-4 lg:py-3 ${
                      isLastOdd ? 'col-span-2 sm:col-span-1 lg:col-span-1' : ''
                    } ${
                      isSelected
                        ? 'border-[#04241C] bg-[#04241C] text-white shadow-[0_10px_24px_rgba(4,36,28,0.18)] lg:translate-x-1 lg:shadow-[0_14px_30px_rgba(4,36,28,0.2)]'
                        : 'border-emerald-950/8 bg-white/90 text-[#0D211B] opacity-90 hover:opacity-100 hover:border-[#0E7A43]/45 hover:bg-white lg:opacity-78'
                    }`}
                  >
                    <div className="flex w-full flex-col gap-1.5 lg:w-auto lg:flex-row lg:items-center lg:gap-3.5 min-w-0">
                      <div className="flex items-center justify-between gap-2 lg:contents">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-200 lg:h-9 lg:w-9 ${
                            isSelected
                              ? 'bg-[#22E575] scale-105'
                              : 'bg-[#ECF7F0] group-hover:bg-[#04241C]'
                          }`}
                        >
                          <ServiceIcon iconKey={service.iconKey} active={isSelected} />
                        </span>
                        <span
                          className={`text-[11px] font-bold tabular-nums lg:hidden ${
                            isSelected ? 'text-[#22E575]' : 'text-[#5C736B]'
                          }`}
                        >
                          {service.number}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`hidden text-[11.5px] font-bold tabular-nums lg:inline ${
                              isSelected ? 'text-[#22E575]' : 'text-[#5C736B]'
                            }`}
                          >
                            {service.number}
                          </span>
                          <span className="font-display text-[12.5px] font-bold leading-snug lg:truncate lg:text-[15px]">
                            {service.title}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      className={`hidden h-4 w-4 shrink-0 transition-transform duration-150 lg:block ${
                        isSelected
                          ? 'translate-x-1 text-[#22E575]'
                          : 'text-[#6A8078] group-hover:translate-x-1 group-hover:text-[#0E7A43]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right 7 cols: Active Capability Detail Architecture Card */}
            <div className="lg:col-span-7">
              <div
                key={activeService.id}
                className="animate-tab-enter flex h-full flex-col justify-between rounded-[20px] border border-emerald-950/10 bg-white p-5 shadow-[0_14px_38px_rgba(4,36,28,0.06)] sm:rounded-[24px] sm:p-9"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-950/8 pb-5 sm:pb-6">
                    <div>
                      <div className="text-[12.5px] font-semibold text-[#0E7A43] sm:text-[13px]">
                        {activeService.number}. Uzmanlık Alanı
                      </div>
                      <h3 className="mt-1.5 font-display text-[22px] font-extrabold leading-tight text-[#0D211B] sm:text-[30px]">
                        {activeService.title}
                      </h3>
                    </div>

                    <div className="w-full rounded-2xl border border-emerald-950/8 bg-[#F6FAF7] px-4 py-3 text-left sm:w-auto sm:px-5 sm:text-right">
                      <div className="font-display text-[28px] font-extrabold leading-none text-[#085E33] tabular-nums sm:text-[30px]">
                        {activeService.impactMetric}
                      </div>
                      <div className="mt-1 text-[11.5px] leading-snug text-[#536860] sm:max-w-[200px]">
                        {activeService.impactContext}
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 font-display text-[17px] font-semibold text-[#0D211B]">
                    {activeService.tagline}
                  </p>
                  <p className="mt-3 text-[15.5px] leading-[1.72] text-[#4A6058]">
                    {activeService.description}
                  </p>

                  {/* Interactive Scope Highlights Tiles */}
                  <div className="mt-7">
                    <h4 className="text-[12.5px] font-bold tracking-[0.08em] text-[#0D211B]">
                      KAPSAM VE MİMARİ YAKLAŞIM
                    </h4>
                    <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeService.highlights.map((item) => (
                        <li
                          key={item}
                          className="interactive-subtile flex items-start gap-2.5 rounded-xl border border-emerald-950/6 bg-[#FAFDFB] p-3.5 text-[14px] leading-relaxed text-[#253C34]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E5F7EC] text-[#0E7A43]">
                            <Check className="h-3 w-3" strokeWidth={2.6} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Deliverables Tiles */}
                  <div className="mt-7 border-t border-emerald-950/8 pt-5">
                    <div className="text-[12px] font-semibold tracking-[0.08em] text-[#5B7068]">
                      TESLİM EDİLEN ÇIKTILAR
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {activeService.deliverables.map((deliv) => (
                        <div
                          key={deliv}
                          className="interactive-subtile rounded-xl border border-emerald-950/8 bg-[#FAFDFB] px-3 py-2.5 text-[12.5px] font-bold leading-snug text-[#0D211B]"
                        >
                          {deliv}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-col items-stretch justify-between gap-3.5 border-t border-emerald-950/8 pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:pt-6">
                  <button
                    type="button"
                    onClick={() => onOpenServicePage(activeService.id)}
                    className="group inline-flex items-center justify-center gap-1.5 text-[14px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] whitespace-nowrap shrink-0 cursor-pointer sm:justify-start"
                  >
                    <span>Hizmet Sayfasını Aç</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestProposal(activeService.title)}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#04241C] px-6 py-3 text-[14px] font-bold text-white transition-all duration-150 hover:bg-[#0B4B36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Bu Çözüm İçin Bilgi Al</span>
                    <ArrowRight className="h-4 w-4 text-[#22E575] transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
