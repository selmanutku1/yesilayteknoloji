import React from 'react';
import { Globe } from 'lucide-react';
import { DownloadLink, ProjectItem } from '../data/siteData';
import { BysDynamicMap } from './BysDynamicMap';

export const StorePlatformIcon: React.FC<{
  platform: DownloadLink['platform'];
  className?: string;
}> = ({ platform, className = 'h-3.5 w-3.5' }) => {
  switch (platform) {
    case 'appstore':
      return (
        <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-current`} aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.59.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3Z" />
        </svg>
      );
    case 'googleplay':
      return (
        <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-current`} aria-hidden="true">
          <path d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734c0-.382.218-.72.61-.92zm11.24 11.24l2.742 2.742-11.245 6.425 8.503-9.167zm3.694-2.11l2.796 1.598c.88.503.88 1.413 0 1.916l-2.796 1.598-3.024-2.556 3.024-2.556zM6.347 1.779L17.592 8.204l-2.742 2.742-8.503-9.167z" />
        </svg>
      );
    case 'appgallery':
      return (
        <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-current`} aria-hidden="true">
          <path d="M6.5 3A3.5 3.5 0 0 0 3 6.5v11A3.5 3.5 0 0 0 6.5 21h11a3.5 3.5 0 0 0 3.5-3.5v-11A3.5 3.5 0 0 0 17.5 3h-11Zm2.75 4.25a.75.75 0 0 1 1.5 0c0 .966.56 1.75 1.25 1.75s1.25-.784 1.25-1.75a.75.75 0 0 1 1.5 0c0 1.795-1.231 3.25-2.75 3.25S9.25 9.045 9.25 7.25Z" />
        </svg>
      );
    case 'web':
      return <Globe className={`${className} shrink-0`} aria-hidden="true" />;
  }
};

const THEME_IMAGE_DEFAULTS: Partial<
  Record<
    ProjectItem['visualTheme'],
    { src: string; alt: string; bgClass: string; imgClass: string; showScrim: boolean }
  >
> = {
  dedektor: {
    src: '/assets/aistudio/image_c928f1cf.png',
    alt: 'Yeşil Dedektör mobil uygulama ekranları',
    bgClass: 'bg-[#17874A]',
    imgClass: 'object-cover object-center',
    showScrim: true,
  },
  gonulluyuz: {
    src: '/assets/aistudio/image_b1655f46.png',
    alt: 'Yeşilay Gönüllüyüz Türkiye gönüllü ağı haritası',
    bgClass: 'bg-[#09342B]',
    imgClass: 'object-contain object-center px-2.5 py-1.5',
    showScrim: false,
  },
  yanimda: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_16.43.45_1c4b2b91.jpeg',
    alt: 'Yeşilay Yanımda dijital destek platformu görseli',
    bgClass: 'bg-white',
    imgClass: 'object-contain p-4',
    showScrim: false,
  },
  kys: {
    src: '/assets/aistudio/image_34130655.png',
    alt: 'Yeşilay Kamp Yönetim Sistemi (KYS) ekranı',
    bgClass: 'bg-[#E8F3EC]',
    imgClass: 'object-cover object-center',
    showScrim: false,
  },
  bys: {
    src: '/assets/aistudio/image_bdd8abfe.png',
    alt: 'Yeşilay Bilgi Yönetim Sistemi (BYS) 81 il haritası',
    bgClass: 'bg-[#EFF6F2]',
    imgClass: 'object-contain p-2',
    showScrim: false,
  },
  birakabilirsin: {
    src: '/assets/aistudio/image_6a929101.png',
    alt: 'Bırakabilirsin — Hayatın Duman Olmasın mobil uygulama görseli',
    bgClass: 'bg-white',
    imgClass: 'object-cover object-center',
    showScrim: false,
  },
};

export const ProjectVisualBanner: React.FC<{
  theme: ProjectItem['visualTheme'];
  imageUrl?: string;
  alt?: string;
  className?: string;
  interactive?: boolean;
}> = ({ theme, imageUrl, alt, className = 'h-44 rounded-t-2xl', interactive = false }) => {
  const [imgFailed, setImgFailed] = React.useState(false);
  const preset = THEME_IMAGE_DEFAULTS[theme];
  const resolvedSrc = imageUrl ?? preset?.src;

  React.useEffect(() => {
    setImgFailed(false);
  }, [resolvedSrc]);

  if (theme === 'bys') {
    return (
      <div className={`relative w-full overflow-hidden bg-[#032018] ${className}`}>
        <BysDynamicMap interactive={interactive} compact={!interactive} />
      </div>
    );
  }

  if (resolvedSrc && !imgFailed) {
    return (
      <div
        className={`relative w-full overflow-hidden ${preset?.bgClass ?? 'bg-[#04241C]'} ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={alt ?? preset?.alt ?? 'Yeşilay Teknoloji ürün görseli'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full ${preset?.imgClass ?? 'object-cover object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
        />
        {preset?.showScrim && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04241C]/25 via-transparent to-transparent"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#04241C] ${className}`}>
      <svg
        viewBox="0 0 420 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bg-${theme}`} x1="0" y1="0" x2="420" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#04241C" />
            <stop offset="65%" stopColor="#094232" />
            <stop offset="100%" stopColor="#0C5A42" />
          </linearGradient>
        </defs>
        <rect width="420" height="180" fill={`url(#bg-${theme})`} />

        <g stroke="#22E575" strokeOpacity="0.1" strokeWidth="1">
          <line x1="0" y1="45" x2="420" y2="45" />
          <line x1="0" y1="90" x2="420" y2="90" />
          <line x1="0" y1="135" x2="420" y2="135" />
          <line x1="70" y1="0" x2="70" y2="180" />
          <line x1="140" y1="0" x2="140" y2="180" />
          <line x1="210" y1="0" x2="210" y2="180" />
          <line x1="280" y1="0" x2="280" y2="180" />
          <line x1="350" y1="0" x2="350" y2="180" />
        </g>

        {theme === 'dedektor' && (
          <g>
            <circle cx="290" cy="90" r="62" stroke="#22E575" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="290" cy="90" r="38" stroke="#22E575" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="290" cy="90" r="14" fill="#22E575" fillOpacity="0.25" stroke="#22E575" strokeWidth="2" />
            <circle cx="290" cy="90" r="5" fill="#22E575" />
            <rect x="52" y="42" width="136" height="34" rx="7" fill="#FFFFFF" fillOpacity="0.08" stroke="#22E575" strokeOpacity="0.35" />
            <rect x="66" y="54" width="64" height="5" rx="2.5" fill="#22E575" />
            <rect x="66" y="64" width="96" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.35" />
            <path d="M188 60 L252 84" stroke="#22E575" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>
        )}

        {theme === 'gonulluyuz' && (
          <g>
            <circle cx="110" cy="90" r="18" fill="#22E575" fillOpacity="0.2" stroke="#22E575" strokeWidth="1.8" />
            <circle cx="215" cy="50" r="14" fill="#FFFFFF" fillOpacity="0.08" stroke="#22E575" strokeOpacity="0.7" />
            <circle cx="215" cy="130" r="14" fill="#FFFFFF" fillOpacity="0.08" stroke="#22E575" strokeOpacity="0.7" />
            <circle cx="324" cy="90" r="22" fill="#22E575" fillOpacity="0.24" stroke="#22E575" strokeWidth="2" />
            <line x1="128" y1="84" x2="201" y2="54" stroke="#22E575" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="128" y1="96" x2="201" y2="126" stroke="#22E575" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="229" y1="54" x2="302" y2="83" stroke="#22E575" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="229" y1="126" x2="302" y2="97" stroke="#22E575" strokeOpacity="0.55" strokeWidth="1.5" />
            <rect x="315" y="81" width="18" height="18" rx="4" fill="#22E575" />
          </g>
        )}

        {theme === 'yanimda' && (
          <g>
            <circle cx="315" cy="90" r="56" stroke="#22E575" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="315" cy="90" r="34" fill="#22E575" fillOpacity="0.16" />
            <path d="M52 124 C110 72, 175 112, 232 64 C265 38, 290 76, 315 90" stroke="#22E575" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="60" y="42" width="118" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.08" stroke="#22E575" strokeOpacity="0.35" />
            <rect x="72" y="54" width="58" height="5" rx="2.5" fill="#22E575" />
            <rect x="72" y="64" width="84" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.35" />
            <circle cx="315" cy="90" r="7" fill="#22E575" />
          </g>
        )}

        {theme === 'kys' && (
          <g>
            <rect x="54" y="34" width="176" height="112" rx="10" fill="#FFFFFF" fillOpacity="0.06" stroke="#22E575" strokeOpacity="0.35" />
            <path d="M96 120 L142 58 L188 120 Z" fill="#22E575" fillOpacity="0.18" stroke="#22E575" strokeWidth="2" strokeLinejoin="round" />
            <path d="M132 120 L142 94 L152 120" stroke="#22E575" strokeWidth="1.8" />
            <rect x="252" y="42" width="112" height="24" rx="5" fill="#22E575" fillOpacity="0.22" />
            <rect x="252" y="78" width="112" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.08" />
            <rect x="252" y="114" width="84" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.08" />
            <rect x="262" y="51" width="54" height="6" rx="3" fill="#22E575" />
            <rect x="262" y="87" width="76" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
          </g>
        )}

        {theme === 'birakabilirsin' && (
          <g>
            <rect x="266" y="22" width="84" height="142" rx="14" fill="#031B15" stroke="#22E575" strokeOpacity="0.55" strokeWidth="1.5" />
            <rect x="280" y="42" width="56" height="38" rx="8" fill="#22E575" fillOpacity="0.18" />
            <path d="M294 64 L304 72 L322 52" stroke="#22E575" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="280" y="92" width="56" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.22" />
            <rect x="280" y="108" width="40" height="8" rx="4" fill="#22E575" fillOpacity="0.5" />
            <circle cx="118" cy="92" r="46" stroke="#22E575" strokeOpacity="0.25" strokeDasharray="5 5" />
            <path d="M96 92 A22 22 0 1 1 140 92" stroke="#22E575" strokeWidth="3" strokeLinecap="round" />
            <rect x="54" y="128" width="136" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.12" />
            <rect x="54" y="128" width="96" height="10" rx="5" fill="#22E575" />
          </g>
        )}
      </svg>
    </div>
  );
};
