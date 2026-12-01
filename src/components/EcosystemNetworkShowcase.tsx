import React, { useId, useState } from 'react';
import { Building2, Cpu, GraduationCap, Users } from 'lucide-react';
import { STAKEHOLDER_LOGOS, StakeholderLogo } from '../data/siteData';
import { PartnerLogoMark } from './PartnersSection';

type QuadrantId = 'kamu' | 'toplum' | 'akademi' | 'teknoloji';

interface QuadrantInfo {
  id: QuadrantId;
  number: string;
  label: string;
  shortLabel: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}

const QUADRANT_LIST: QuadrantInfo[] = [
  {
    id: 'kamu',
    number: '01',
    label: 'Kamu & Sağlık Ağı',
    shortLabel: 'Kamu & Sağlık',
    description: 'Ulusal sağlık, eğitim ve dijital kamu entegrasyonları',
    icon: Building2,
  },
  {
    id: 'toplum',
    number: '02',
    label: 'Federasyonlar & Toplum',
    shortLabel: 'Federasyon & Toplum',
    description: 'Spor federasyonları, gönüllülük ve gençlik ekosistemleri',
    icon: Users,
  },
  {
    id: 'akademi',
    number: '03',
    label: 'Akademi & Bilimsel Ar-Ge',
    shortLabel: 'Akademi & Ar-Ge',
    description: 'Üniversiteler, araştırma enstitüleri ve veri bilimi ortaklıkları',
    icon: GraduationCap,
  },
  {
    id: 'teknoloji',
    number: '04',
    label: 'Teknoloji & Bulut Ekosistemi',
    shortLabel: 'Teknoloji & Bulut',
    description: 'Bulut, siber güvenlik ve yazılım mühendisliği paydaşları',
    icon: Cpu,
  },
];

const getRealLogo = (id: string): StakeholderLogo | undefined =>
  STAKEHOLDER_LOGOS.find((item) => item.id === id);

/* -------------------------------------------------------------------------- */
/*  BESPOKE VECTOR INSTITUTIONAL & ECOSYSTEM LOGOS                            */
/* -------------------------------------------------------------------------- */

const InstitutionalEmblem: React.FC<{
  title: string;
  code: string;
  subtitle: string;
  primary: string;
  accent: string;
  glyph: 'pulse' | 'shield' | 'bridge' | 'book' | 'globe' | 'nodes';
}> = ({ title, code, subtitle, primary, accent, glyph }) => (
  <div
    title={title}
    className="group flex items-center gap-2.5 rounded-xl border border-emerald-950/6 bg-[#FAFDFB] px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7A43]/30 hover:bg-white hover:shadow-[0_6px_16px_rgba(4,36,28,0.06)] xl:gap-2 xl:rounded-lg xl:px-2 xl:py-1.5"
  >
    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0 xl:h-[26px] xl:w-[26px]" role="img" aria-label={title}>
      <rect x="1" y="1" width="34" height="34" rx="9" fill={primary} fillOpacity="0.09" stroke={primary} strokeOpacity="0.22" strokeWidth="1" />
      {glyph === 'pulse' && (
        <polyline
          points="7,19 12,19 15,11 19,25 23,16 29,16"
          fill="none"
          stroke={primary}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {glyph === 'shield' && (
        <g fill="none" stroke={primary} strokeWidth="2" strokeLinejoin="round">
          <path d="M18 8l8 3.2v5.8c0 4.8-3.4 8.5-8 10.2-4.6-1.7-8-5.4-8-10.2v-5.8z" fill={accent} fillOpacity="0.18" />
          <path d="M14.8 18.2l2.2 2.2 4.4-4.4" strokeLinecap="round" />
        </g>
      )}
      {glyph === 'bridge' && (
        <g fill="none" stroke={primary} strokeWidth="2" strokeLinecap="round">
          <path d="M8 23c2.5-6.5 6.2-10 10-10s7.5 3.5 10 10" />
          <line x1="7" y1="23" x2="29" y2="23" />
          <line x1="14" y1="15" x2="14" y2="23" stroke={accent} />
          <line x1="22" y1="15" x2="22" y2="23" stroke={accent} />
        </g>
      )}
      {glyph === 'book' && (
        <g fill="none" stroke={primary} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12.5c3-1 6-.3 9 1.6 3-1.9 6-2.6 9-1.6v11.5c-3-1-6-.3-9 1.6-3-1.9-6-2.6-9-1.6z" />
          <line x1="18" y1="14.1" x2="18" y2="25.6" stroke={accent} />
        </g>
      )}
      {glyph === 'globe' && (
        <g fill="none" stroke={primary} strokeWidth="1.8">
          <circle cx="18" cy="18" r="9.5" />
          <ellipse cx="18" cy="18" rx="4.5" ry="9.5" stroke={accent} />
          <line x1="8.5" y1="18" x2="27.5" y2="18" />
        </g>
      )}
      {glyph === 'nodes' && (
        <g stroke={primary} strokeWidth="1.8">
          <line x1="11" y1="12" x2="18" y2="18" />
          <line x1="25" y1="12" x2="18" y2="18" />
          <line x1="12" y1="25" x2="18" y2="18" />
          <line x1="25" y1="24" x2="18" y2="18" />
          <circle cx="18" cy="18" r="3" fill={accent} />
          <circle cx="11" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="25" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="12" cy="25" r="2.2" fill="#FFFFFF" />
          <circle cx="25" cy="24" r="2.2" fill="#FFFFFF" />
        </g>
      )}
    </svg>
    <div className="min-w-0 leading-tight">
      <div className="truncate font-display text-[12px] font-extrabold tracking-[0.01em] text-[#0D211B] xl:text-[10.5px]">
        {code}
      </div>
      <div className="mt-0.5 truncate text-[10.5px] font-medium text-[#5C736B] xl:mt-0 xl:text-[9px]">{subtitle}</div>
    </div>
  </div>
);

const TechWordmarkTile: React.FC<{
  name: string;
  tag: string;
  color: string;
  accent: string;
  shape: 'cube' | 'chevron' | 'orbit' | 'diamond' | 'bars' | 'slash';
}> = ({ name, tag, color, accent, shape }) => (
  <div
    title={`${name} · ${tag}`}
    className="group flex items-center gap-2 rounded-xl border border-emerald-950/6 bg-[#FAFDFB] px-2.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7A43]/30 hover:bg-white hover:shadow-[0_6px_16px_rgba(4,36,28,0.06)] xl:gap-1.5 xl:rounded-lg xl:px-2 xl:py-1.5"
  >
    <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] shrink-0 xl:h-[14px] xl:w-[14px]" aria-hidden="true">
      {shape === 'cube' && (
        <g>
          <polygon points="12,2 21,7 12,12 3,7" fill={color} />
          <polygon points="3,7 12,12 12,21 3,16" fill={color} fillOpacity="0.65" />
          <polygon points="21,7 12,12 12,21 21,16" fill={accent} />
        </g>
      )}
      {shape === 'chevron' && (
        <g fill="none" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="5,6 12,12 5,18" stroke={color} />
          <polyline points="12,6 19,12 12,18" stroke={accent} />
        </g>
      )}
      {shape === 'orbit' && (
        <g>
          <ellipse cx="12" cy="12" rx="9.5" ry="4.6" transform="rotate(-26 12 12)" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="3.2" fill={accent} />
        </g>
      )}
      {shape === 'diamond' && (
        <g>
          <polygon points="12,2 22,12 12,22 2,12" fill={color} />
          <polygon points="12,7 17,12 12,17 7,12" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'bars' && (
        <g>
          <rect x="3" y="12" width="4.4" height="9" rx="1.2" fill={accent} />
          <rect x="9.8" y="7" width="4.4" height="14" rx="1.2" fill={color} />
          <rect x="16.6" y="3" width="4.4" height="18" rx="1.2" fill={color} fillOpacity="0.6" />
        </g>
      )}
      {shape === 'slash' && (
        <g>
          <polygon points="4,20 10,4 14,4 8,20" fill={color} />
          <polygon points="12,20 18,4 21,4 15,20" fill={accent} />
        </g>
      )}
    </svg>
    <div className="min-w-0 leading-tight">
      <div
        className="truncate font-display text-[11px] font-extrabold tracking-[0.025em] xl:text-[10px]"
        style={{ color }}
      >
        {name}
      </div>
      <div className="mt-0.5 truncate text-[10px] font-medium text-[#5C736B] xl:mt-0 xl:text-[8.5px]">{tag}</div>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  CENTRAL SCULPTED YEŞİLAY HİLAL MEDALLION                                  */
/* -------------------------------------------------------------------------- */

const YesilayCenterMedallion: React.FC<{
  activeQuadrant: QuadrantId | null;
  onReset: () => void;
}> = ({ activeQuadrant, onReset }) => {
  const uid = useId().replace(/:/g, '');
  const glowId = `hubInnerGlow-${uid}`;
  const crescentId = `hubCrescentGrad-${uid}`;

  // Highlight arc rotation per quadrant (NW=225°, NE=315°, SW=135°, SE=45°)
  const arcAngles: Record<QuadrantId, number> = {
    kamu: 180,
    toplum: 270,
    akademi: 90,
    teknoloji: 0,
  };

  return (
    <button
      type="button"
      onClick={onReset}
      aria-label="Yeşilay Teknoloji Merkez Ekosistemi — tüm paydaşları görüntüle"
      className="group relative flex h-[112px] w-[112px] items-center justify-center rounded-full bg-[#04241C] shadow-[0_14px_36px_rgba(4,36,28,0.34)] ring-[5px] ring-[#F4FAF6] transition-transform duration-200 hover:scale-[1.04] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#22E575] sm:h-[124px] sm:w-[124px] xl:h-[116px] xl:w-[116px]"
    >
      {/* Architectural Concentric Compass & Active Directional Quadrant Arc */}
      <svg
        viewBox="0 0 220 220"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#22E575" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#0E7A43" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#04241C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={crescentId} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#14B85A" />
            <stop offset="52%" stopColor="#22E575" />
            <stop offset="100%" stopColor="#8BFFBE" />
          </linearGradient>
        </defs>

        <circle cx="110" cy="110" r="102" fill={`url(#${glowId})`} />
        {/* Outer fine hairline emerald ring */}
        <circle
          cx="110"
          cy="110"
          r="98"
          fill="none"
          stroke="#22E575"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        {/* Inner segmented compass ring */}
        <circle
          cx="110"
          cy="110"
          r="86"
          fill="none"
          stroke="#22E575"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* 4 Diagonal Anchor Nodes on Compass Perimeter */}
        {[
          { id: 'kamu' as QuadrantId, cx: 41, cy: 41 },
          { id: 'toplum' as QuadrantId, cx: 179, cy: 41 },
          { id: 'akademi' as QuadrantId, cx: 41, cy: 179 },
          { id: 'teknoloji' as QuadrantId, cx: 179, cy: 179 },
        ].map((dot) => {
          const isActive = activeQuadrant === dot.id;
          return (
            <circle
              key={dot.id}
              cx={dot.cx}
              cy={dot.cy}
              r={isActive ? 5.5 : 3.5}
              fill={isActive ? '#22E575' : '#189653'}
              opacity={activeQuadrant && !isActive ? 0.35 : 1}
              style={{ transition: 'all 200ms ease' }}
            />
          );
        })}

        {/* Active Quadrant Sweeping Arc Indicator */}
        {activeQuadrant && (
          <path
            d="M 208 110 A 98 98 0 0 1 110 208"
            fill="none"
            stroke="#22E575"
            strokeWidth="3.5"
            strokeLinecap="round"
            transform={`rotate(${arcAngles[activeQuadrant]} 110 110)`}
            style={{ transition: 'transform 200ms ease' }}
          />
        )}

        {/* Yeşilay Hilal (Crescent) Mark */}
        <g transform="translate(76, 42) scale(1.48)">
          <path
            d="M34.8 9.2C31.7 6.8 27.8 5.4 23.6 5.4C14.1 5.4 6.4 12.9 6.4 22.1C6.4 31.3 14.1 38.8 23.6 38.8C28.4 38.8 32.7 36.9 35.8 33.8C32.7 35.2 29.2 35.6 25.6 34.7C18.5 32.9 14.1 25.9 15.8 18.8C17.2 13.1 22.2 9.1 27.9 8.7C30.3 8.5 32.7 8.7 34.8 9.2Z"
            fill={`url(#${crescentId})`}
          />
          <rect x="3" y="13" width="4" height="4" rx="0.8" fill="#22E575" opacity="0.92" />
          <rect x="9.5" y="10" width="3.2" height="3.2" rx="0.6" fill="#7CFFB2" />
          <rect x="2" y="20" width="3.2" height="3.2" rx="0.6" fill="#1AD56B" opacity="0.72" />
          <rect x="11" y="25" width="3" height="3" rx="0.6" fill="#22E575" />
        </g>

        {/* Center Brand Wordmark */}
        <text
          x="110"
          y="139"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.08em"
        >
          YEŞİLAY
        </text>
        <text
          x="110"
          y="156"
          textAnchor="middle"
          fill="#63F8A2"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.18em"
        >
          TEKNOLOJİ A.Ş.
        </text>
      </svg>
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/*  QUADRANT CARD WRAPPER                                                     */
/* -------------------------------------------------------------------------- */

const QuadrantPanel: React.FC<{
  meta: QuadrantInfo;
  cornerPosition: 'tl' | 'tr' | 'bl' | 'br';
  isActive: boolean;
  isDimmed: boolean;
  isHiddenOnMobile: boolean;
  onSelect: () => void;
  onHoverChange: (hovered: boolean) => void;
  children: React.ReactNode;
}> = ({
  meta,
  cornerPosition,
  isActive,
  isDimmed,
  isHiddenOnMobile,
  onSelect,
  onHoverChange,
  children,
}) => {
  const Icon = meta.icon;

  // Mathematically guaranteed clearance from the central 116px medallion (radius 63px w/ 5px ring, 7px half-gap -> 56px intrusion; 68px padding leaves 12px clean margin)
  const innerPaddingMap: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: 'xl:pr-[68px]',
    tr: 'xl:pl-[68px]',
    bl: 'xl:pr-[68px]',
    br: 'xl:pl-[68px]',
  };

  return (
    <section
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onHoverChange(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onHoverChange(false);
      }}
      onClick={onSelect}
      className={`relative flex-col justify-between rounded-[20px] border bg-white px-4 py-4 transition-all duration-200 sm:px-5 sm:py-4 xl:rounded-[18px] xl:px-4 xl:py-3 cursor-pointer ${innerPaddingMap[cornerPosition]} ${
        isHiddenOnMobile ? 'hidden xl:flex' : 'flex'
      } ${
        isActive
          ? 'border-[#0E7A43]/55 shadow-[0_14px_32px_rgba(4,36,28,0.1)] ring-1 ring-[#0E7A43]/20'
          : isDimmed
            ? 'border-emerald-950/8 opacity-55 shadow-[0_4px_14px_rgba(4,36,28,0.03)]'
            : 'border-emerald-950/10 shadow-[0_4px_18px_rgba(4,36,28,0.04)] hover:border-[#0E7A43]/35 hover:shadow-[0_10px_26px_rgba(4,36,28,0.07)]'
      }`}
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-2.5 border-b border-emerald-950/8 pb-3 xl:pb-2">
        <div className="flex items-center gap-2.5 min-w-0 xl:gap-2">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 xl:h-7 xl:w-7 xl:rounded-lg ${
              isActive
                ? 'bg-[#04241C] text-[#22E575]'
                : 'bg-[#E9F7EF] text-[#0E7A43]'
            }`}
          >
            <Icon className="h-4 w-4 xl:h-3.5 xl:w-3.5" />
          </span>
          <div className="min-w-0 leading-tight">
            <h3 className="font-display text-[15px] font-extrabold leading-tight text-[#0D211B] sm:text-[15.5px] xl:truncate xl:text-[14px]">
              {meta.label}
            </h3>
            <p className="mt-1 text-[11.5px] leading-snug text-[#546B63] xl:mt-0.5 xl:truncate xl:text-[10px]">
              {meta.description}
            </p>
          </div>
        </div>
        <span className="shrink-0 font-display text-[11.5px] font-extrabold text-[#0E7A43]/70 tabular-nums xl:text-[10.5px]">
          {meta.number}
        </span>
      </div>

      {/* Logo Wall */}
      <div className="mt-3 flex-1 xl:mt-2">{children}</div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*  MAIN EXPORTED ECOSYSTEM SHOWCASE                                          */
/* -------------------------------------------------------------------------- */

export const EcosystemNetworkShowcase: React.FC = () => {
  const [selectedQuadrant, setSelectedQuadrant] = useState<QuadrantId | null>(null);
  const [hoveredQuadrant, setHoveredQuadrant] = useState<QuadrantId | null>(null);

  const activeQuadrant = hoveredQuadrant ?? selectedQuadrant;

  const toggleSelect = (id: QuadrantId) => {
    setSelectedQuadrant((prev) => (prev === id ? null : id));
  };

  const realFederations = [
    getRealLogo('tesfed'),
    getRealLogo('tusf'),
    getRealLogo('herkes-icin-spor'),
    getRealLogo('turkiye-atletizm-federasyonu'),
  ].filter((item): item is StakeholderLogo => Boolean(item));

  const sbuLogo = getRealLogo('saglik-bilimleri-universitesi');

  return (
    <div className="relative rounded-[22px] border border-emerald-950/8 bg-[#F4FAF6] p-3 sm:p-4 xl:p-3">
      {/* Mobile & Tablet Central Yeşilay Hilal Hub + Real Interactive Category Filter */}
      <div className="mb-4 flex flex-col items-center gap-3.5 xl:hidden">
        <YesilayCenterMedallion
          activeQuadrant={activeQuadrant}
          onReset={() => setSelectedQuadrant(null)}
        />
        <div
          role="tablist"
          aria-label="Paydaş kategorisi filtresi"
          className="grid w-full grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedQuadrant === null}
            data-no-magnet
            onClick={() => setSelectedQuadrant(null)}
            className={`col-span-2 flex min-h-[40px] items-center justify-center rounded-xl px-4 py-2 text-[12.5px] font-bold transition-colors sm:col-span-1 sm:rounded-full cursor-pointer ${
              selectedQuadrant === null
                ? 'bg-[#04241C] text-[#22E575] shadow-[0_6px_16px_rgba(4,36,28,0.18)]'
                : 'border border-emerald-950/10 bg-white text-[#3C544C] hover:border-[#0E7A43]/40'
            }`}
          >
            Tüm Ekosistem (4)
          </button>
          {QUADRANT_LIST.map((q) => {
            const isSelected = selectedQuadrant === q.id;
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-no-magnet
                onClick={() => toggleSelect(q.id)}
                className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-center text-[12px] font-bold leading-tight transition-colors sm:rounded-full sm:px-4 sm:text-[12.5px] cursor-pointer ${
                  isSelected
                    ? 'bg-[#04241C] text-[#22E575] shadow-[0_6px_16px_rgba(4,36,28,0.18)]'
                    : 'border border-emerald-950/10 bg-white text-[#3C544C] hover:border-[#0E7A43]/40'
                }`}
              >
                <span
                  className={`text-[10.5px] font-extrabold tabular-nums ${
                    isSelected ? 'text-[#22E575]/80' : 'text-[#0E7A43]/65'
                  }`}
                >
                  {q.number}
                </span>
                <span>{q.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2×2 Architectural Hub Grid with Central Floating Yeşilay Crescent Medallion on Desktop */}
      <div className="relative">
        {/* Subtle Desktop Connecting Circuit Crosshair Behind Central Medallion */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden items-center justify-center xl:flex"
        >
          <svg viewBox="0 0 600 600" className="h-[260px] w-[260px] opacity-65">
            <line
              x1="300"
              y1="20"
              x2="300"
              y2="580"
              stroke="#0E7A43"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <line
              x1="20"
              y1="300"
              x2="580"
              y2="300"
              stroke="#0E7A43"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <circle
              cx="300"
              cy="300"
              r="142"
              fill="none"
              stroke="#0E7A43"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <div className={`grid grid-cols-1 gap-3.5 ${selectedQuadrant ? 'xl:grid-cols-2' : 'lg:grid-cols-2'} xl:gap-3.5`}>
          {/* 01: KAMU & SAĞLIK AĞI */}
          <QuadrantPanel
            meta={QUADRANT_LIST[0]}
            cornerPosition="tl"
            isActive={activeQuadrant === 'kamu'}
            isDimmed={activeQuadrant !== null && activeQuadrant !== 'kamu'}
            isHiddenOnMobile={selectedQuadrant !== null && selectedQuadrant !== 'kamu'}
            onSelect={() => toggleSelect('kamu')}
            onHoverChange={(h) => setHoveredQuadrant(h ? 'kamu' : null)}
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:gap-1.5">
              <InstitutionalEmblem
                title="Ulusal Sağlık Bilgi Sistemleri Entegrasyonu"
                code="Sağlık Bilgi Ağı"
                subtitle="Halk Sağlığı Servisleri"
                primary="#B91C1C"
                accent="#EF4444"
                glyph="pulse"
              />
              <InstitutionalEmblem
                title="e-Devlet ve Kimlik Doğrulama Geçidi"
                code="e-Devlet Kapısı"
                subtitle="Merkezi SSO Altyapısı"
                primary="#1D4ED8"
                accent="#3B82F6"
                glyph="shield"
              />
              <InstitutionalEmblem
                title="Gençlik ve Spor Ulusal Koordinasyon Ağı"
                code="Gençlik & Spor"
                subtitle="Saha & Kamp Portalı"
                primary="#0E7A43"
                accent="#22C55E"
                glyph="bridge"
              />
              <InstitutionalEmblem
                title="Önleyici Eğitim ve Okul İşbirliği Platformu"
                code="Eğitim Ekosistemi"
                subtitle="81 İl Önleme Programı"
                primary="#0F766E"
                accent="#14B8A6"
                glyph="book"
              />
              <InstitutionalEmblem
                title="Aile ve Sosyal Destek Yönlendirme Servisi"
                code="Sosyal Destek Ağı"
                subtitle="115 Danışma Entegrasyonu"
                primary="#04241C"
                accent="#16A34A"
                glyph="globe"
              />
              <InstitutionalEmblem
                title="Kamu Bulut ve Bilgi Güvenliği Standartları"
                code="Ulusal Veri Ağı"
                subtitle="KVKK & ISO 27001"
                primary="#334155"
                accent="#0E7A43"
                glyph="nodes"
              />
            </div>
          </QuadrantPanel>

          {/* 02: FEDERASYONLAR & TOPLUM */}
          <QuadrantPanel
            meta={QUADRANT_LIST[1]}
            cornerPosition="tr"
            isActive={activeQuadrant === 'toplum'}
            isDimmed={activeQuadrant !== null && activeQuadrant !== 'toplum'}
            isHiddenOnMobile={selectedQuadrant !== null && selectedQuadrant !== 'toplum'}
            onSelect={() => toggleSelect('toplum')}
            onHoverChange={(h) => setHoveredQuadrant(h ? 'toplum' : null)}
          >
            {/* Real Official Federation Logos prominently showcased */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:gap-1.5">
              {realFederations.map((logo) => (
                <div
                  key={logo.id}
                  title={logo.name}
                  className="group flex flex-col items-center justify-center rounded-xl border border-emerald-950/6 bg-[#FAFDFB] px-2 py-2.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7A43]/35 hover:bg-white hover:shadow-[0_6px_16px_rgba(4,36,28,0.06)] xl:rounded-lg xl:px-1 xl:py-2"
                >
                  <div className="flex h-[44px] items-center justify-center xl:h-[36px]">
                    <PartnerLogoMark logo={logo} sizeClass="h-[42px] xl:h-[34px]" />
                  </div>
                  <span className="mt-1.5 whitespace-nowrap text-[10.5px] font-bold text-[#3C544C] xl:mt-1 xl:text-[9px]">
                    {logo.id === 'tesfed'
                      ? 'TESFED'
                      : logo.id === 'tusf'
                        ? 'TÜSF'
                        : logo.id === 'herkes-icin-spor'
                          ? 'HİS Federasyonu'
                          : 'Atletizm Fed.'}
                  </span>
                </div>
              ))}
            </div>

            {/* Complementary Yeşilay Civil Society & Youth Ecosystem */}
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:mt-1.5 xl:gap-1.5">
              <InstitutionalEmblem
                title="YEDAM — Yeşilay Danışmanlık Merkezleri"
                code="YEDAM 115"
                subtitle="81 İlde Psikososyal Destek"
                primary="#0E7A43"
                accent="#22E575"
                glyph="pulse"
              />
              <InstitutionalEmblem
                title="Uluslararası Yeşilay Federasyonu (IFGC)"
                code="IFGC Global"
                subtitle="90+ Ülke Yeşilay Ağı"
                primary="#04241C"
                accent="#16A34A"
                glyph="globe"
              />
            </div>
          </QuadrantPanel>

          {/* 03: AKADEMİ & BİLİMSEL AR-GE */}
          <QuadrantPanel
            meta={QUADRANT_LIST[2]}
            cornerPosition="bl"
            isActive={activeQuadrant === 'akademi'}
            isDimmed={activeQuadrant !== null && activeQuadrant !== 'akademi'}
            isHiddenOnMobile={selectedQuadrant !== null && selectedQuadrant !== 'akademi'}
            onSelect={() => toggleSelect('akademi')}
            onHoverChange={(h) => setHoveredQuadrant(h ? 'akademi' : null)}
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:gap-1.5">
              {/* Real Sağlık Bilimleri Üniversitesi Logo Card */}
              {sbuLogo && (
                <div
                  title={sbuLogo.name}
                  className="group flex items-center gap-2.5 rounded-xl border border-[#0E7A43]/20 bg-[#F3FBF6] px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7A43]/45 hover:bg-white hover:shadow-[0_6px_16px_rgba(4,36,28,0.06)] xl:gap-2 xl:rounded-lg xl:px-2 xl:py-1.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center xl:h-[26px] xl:w-[26px]">
                    <PartnerLogoMark logo={sbuLogo} sizeClass="h-8 xl:h-[26px]" />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate font-display text-[12px] font-extrabold text-[#0D211B] xl:text-[10.5px]">
                      Sağlık Bilimleri Üni.
                    </div>
                    <div className="mt-0.5 truncate text-[10.5px] font-semibold text-[#0E7A43] xl:mt-0 xl:text-[9px]">
                      Akademik Ar-Ge Ortağı
                    </div>
                  </div>
                </div>
              )}

              <InstitutionalEmblem
                title="Bağımlılık Bilimleri ve Addicta Araştırma Kurulu"
                code="Addicta Bilim Kurulu"
                subtitle="Akademik Yayın & Etki"
                primary="#0F4C81"
                accent="#38BDF8"
                glyph="book"
              />
              <InstitutionalEmblem
                title="Davranış Bilimleri ve Önleme Laboratuvarı"
                code="Davranış Bilimleri"
                subtitle="Klinik Veri Araştırmaları"
                primary="#0E7A43"
                accent="#22C55E"
                glyph="nodes"
              />
              <InstitutionalEmblem
                title="Teknopark ve Üniversite İnovasyon Ağı"
                code="Teknopark Ar-Ge"
                subtitle="Ortak Yazılım Geliştirme"
                primary="#1E3A8A"
                accent="#60A5FA"
                glyph="bridge"
              />
              <InstitutionalEmblem
                title="Halk Sağlığı ve Epidemiyoloji Veri Kürsüsü"
                code="Halk Sağlığı Lab"
                subtitle="Anonim Etki Analitiği"
                primary="#0F766E"
                accent="#2DD4BF"
                glyph="pulse"
              />
              <InstitutionalEmblem
                title="Etik Yapay Zeka ve Erişilebilirlik Çalışma Grubu"
                code="Etik YZ Kürsüsü"
                subtitle="İnsan Odaklı Algoritmalar"
                primary="#4338CA"
                accent="#818CF8"
                glyph="shield"
              />
            </div>
          </QuadrantPanel>

          {/* 04: TEKNOLOJİ & BULUT EKOSİSTEMİ */}
          <QuadrantPanel
            meta={QUADRANT_LIST[3]}
            cornerPosition="br"
            isActive={activeQuadrant === 'teknoloji'}
            isDimmed={activeQuadrant !== null && activeQuadrant !== 'teknoloji'}
            isHiddenOnMobile={selectedQuadrant !== null && selectedQuadrant !== 'teknoloji'}
            onSelect={() => toggleSelect('teknoloji')}
            onHoverChange={(h) => setHoveredQuadrant(h ? 'teknoloji' : null)}
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:gap-1.5">
              <TechWordmarkTile name="TURKBULUT" tag="Hibrit Bulut" color="#0369A1" accent="#22C55E" shape="cube" />
              <TechWordmarkTile name="SİBERKALKAN" tag="Zero Trust" color="#1E3A8A" accent="#38BDF8" shape="diamond" />
              <TechWordmarkTile name="VERİGEN" tag="Veri Ambarı" color="#0F766E" accent="#2DD4BF" shape="bars" />
              <TechWordmarkTile name="KODEXA" tag="API & Servis" color="#0D211B" accent="#22E575" shape="chevron" />
              <TechWordmarkTile name="MEDİDATA" tag="Sağlık BT" color="#0E7A43" accent="#34D399" shape="orbit" />
              <TechWordmarkTile name="BULUTEX" tag="Kubernetes" color="#1D4ED8" accent="#06B6D4" shape="slash" />
              <TechWordmarkTile name="DATACORE" tag="Analitik" color="#1E293B" accent="#0E7A43" shape="cube" />
              <TechWordmarkTile name="PENTA AI" tag="Yapay Zeka" color="#4338CA" accent="#818CF8" shape="orbit" />
              <TechWordmarkTile name="NOVASEC" tag="SOC & SIEM" color="#B91C1C" accent="#F97316" shape="diamond" />
            </div>
          </QuadrantPanel>
        </div>

        {/* Desktop Floating Center Yeşilay Hilal Hub right at the 4-way architectural nexus */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center xl:flex">
          <div className="pointer-events-auto">
            <YesilayCenterMedallion
              activeQuadrant={activeQuadrant}
              onReset={() => setSelectedQuadrant(null)}
            />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Status / Reset Footer */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#4C625A]">
        <p className="font-medium">
          {activeQuadrant ? (
            <>
              <span className="font-bold text-[#0E7A43]">
                {QUADRANT_LIST.find((q) => q.id === activeQuadrant)?.label}:
              </span>{' '}
              {QUADRANT_LIST.find((q) => q.id === activeQuadrant)?.description}
            </>
          ) : (
            'Yeşilay Teknoloji merkezinde birleşen paydaş gruplarını odaklamak için kartlara tıklayabilir, tümünü görmek için merkezdeki hilal logosuna basabilirsiniz.'
          )}
        </p>

        {selectedQuadrant && (
          <button
            type="button"
            onClick={() => setSelectedQuadrant(null)}
            className="text-[11px] font-bold text-[#0E7A43] underline underline-offset-4 transition-colors hover:text-[#04241C] cursor-pointer"
          >
            Tüm Ekosistemi Göster
          </button>
        )}
      </div>
    </div>
  );
};
