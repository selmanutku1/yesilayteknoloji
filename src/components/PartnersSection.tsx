import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STAKEHOLDER_LOGOS, StakeholderLogo } from '../data/siteData';

export const PartnerLogoMark: React.FC<{
  logo: StakeholderLogo;
  sizeClass?: string;
}> = ({ logo, sizeClass = 'h-[82px]' }) => {
  if (logo.svgCrop) {
    const { viewBox, imgWidth, imgHeight, circleClip } = logo.svgCrop;
    const clipId = `partner-clip-${logo.id}-${sizeClass.replace(/[^a-zA-Z0-9]/g, '')}`;
    return (
      <svg
        viewBox={viewBox}
        className={`${sizeClass} aspect-square overflow-hidden transition-transform duration-200 group-hover:scale-105`}
        role="img"
        aria-label={logo.name}
      >
        {circleClip && (
          <defs>
            <clipPath id={clipId}>
              <circle cx={circleClip.cx} cy={circleClip.cy} r={circleClip.r} />
            </clipPath>
          </defs>
        )}
        <image
          href={logo.imageUrl}
          x="0"
          y="0"
          width={imgWidth}
          height={imgHeight}
          clipPath={circleClip ? `url(#${clipId})` : undefined}
        />
      </svg>
    );
  }

  return (
    <img
      src={logo.imageUrl}
      alt={logo.name}
      referrerPolicy="no-referrer"
      className={`${sizeClass} max-w-[180px] object-contain transition-transform duration-200 group-hover:scale-105`}
    />
  );
};

interface PartnersSectionProps {
  onOpenCollaborations?: () => void;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({
  onOpenCollaborations,
}) => {
  // Repeat twice per half so -50% marquee loops seamlessly even on wide screens
  const marqueeTrack = [
    ...STAKEHOLDER_LOGOS,
    ...STAKEHOLDER_LOGOS,
    ...STAKEHOLDER_LOGOS,
    ...STAKEHOLDER_LOGOS,
  ];

  return (
    <section id="is-ortaklarimiz" className="relative overflow-hidden bg-[#F6FAF7] py-14 sm:py-16 lg:py-22">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:items-end sm:gap-6 sm:text-left">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[13px]">
              PAYDAŞLARIMIZ
            </p>
            <h2 className="mt-2 font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D211B] sm:mt-2.5 sm:text-[38px] [text-wrap:balance]">
              Kurumsal paydaşlarımız ve iş birliklerimiz
            </h2>
          </div>

          {onOpenCollaborations && (
            <button
              type="button"
              onClick={onOpenCollaborations}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#04241C]/15 bg-white px-6 py-3 text-[14px] font-bold text-[#04241C] shadow-[0_6px_18px_rgba(4,36,28,0.05)] transition-all duration-200 hover:border-[#04241C] hover:bg-[#04241C] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] sm:w-auto sm:self-end"
            >
              <span>Tüm İşbirliklerimizi Keşfedin</span>
              <ArrowRight className="h-4 w-4 text-[#0E7A43] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[#22E575]" />
            </button>
          )}
        </div>
      </div>

      {/* Full-Width Continuous Logo Slider */}
      <div className="partner-marquee-wrap relative mt-8 overflow-hidden py-3 sm:mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F6FAF7] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F6FAF7] to-transparent sm:w-28"
        />

        <div
          className="animate-partner-marquee flex items-center gap-3.5 px-4 sm:gap-5"
          role="region"
          aria-label="Paydaş kurum logoları"
        >
          {marqueeTrack.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="group flex h-[136px] w-[186px] shrink-0 flex-col items-center justify-between rounded-2xl border border-emerald-950/10 bg-white px-4 py-3.5 text-center shadow-[0_6px_18px_rgba(4,36,28,0.04)] transition-all duration-200 hover:border-[#0E7A43]/35 hover:shadow-[0_12px_28px_rgba(4,36,28,0.08)] sm:h-[156px] sm:w-[244px] sm:px-5 sm:py-4"
            >
              <div className="flex flex-1 w-full items-center justify-center">
                <PartnerLogoMark logo={logo} sizeClass="h-[68px] sm:h-[82px]" />
              </div>
              <span className="mt-2 line-clamp-1 w-full text-[11.5px] font-semibold text-[#3C544C] group-hover:text-[#04241C] sm:mt-2.5 sm:text-[12px]">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
