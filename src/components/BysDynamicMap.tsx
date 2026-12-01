import React, { useEffect, useId, useState } from 'react';
import turkeyBysMap from '../assets/images/turkey_bys_transparent.png';

interface MapHub {
  id: string;
  city: string;
  region: string;
  x: number;
  y: number;
  isHQ?: boolean;
}

const TURKEY_HUBS: MapHub[] = [
  { id: 'istanbul', city: 'İstanbul', region: 'Genel Merkez · Sepetçiler Kasrı', x: 211, y: 80, isHQ: true },
  { id: 'bursa', city: 'Bursa', region: 'Marmara Saha Koordinasyonu', x: 224, y: 152 },
  { id: 'izmir', city: 'İzmir', region: 'Ege Bölge Ağı', x: 108, y: 267 },
  { id: 'ankara', city: 'Ankara', region: 'İç Anadolu Bölge Merkezi', x: 412, y: 190 },
  { id: 'antalya', city: 'Antalya', region: 'Batı Akdeniz Koordinasyonu', x: 312, y: 376 },
  { id: 'konya', city: 'Konya', region: 'Orta Anadolu Şube Ağı', x: 420, y: 312 },
  { id: 'samsun', city: 'Samsun', region: 'Orta Karadeniz Şube Ağı', x: 572, y: 102 },
  { id: 'kayseri', city: 'Kayseri', region: 'İç Anadolu Operasyon Noktası', x: 564, y: 262 },
  { id: 'adana', city: 'Adana', region: 'Doğu Akdeniz Bölge Ağı', x: 542, y: 378 },
  { id: 'gaziantep', city: 'Gaziantep', region: 'Güneydoğu Koordinasyonu', x: 658, y: 368 },
  { id: 'trabzon', city: 'Trabzon', region: 'Doğu Karadeniz Bölge Ağı', x: 762, y: 128 },
  { id: 'diyarbakir', city: 'Diyarbakır', region: 'Güneydoğu Şube Ağı', x: 808, y: 314 },
  { id: 'erzurum', city: 'Erzurum', region: 'Doğu Anadolu Bölge Merkezi', x: 866, y: 186 },
  { id: 'van', city: 'Van', region: 'Doğu Anadolu Saha Ağı', x: 1024, y: 272 },
  { id: 'lefkosa', city: 'Lefkoşa', region: 'KKTC Yeşilay Ağı', x: 463, y: 513 },
];

const HQ = TURKEY_HUBS[0];
const REGIONAL_HUBS = TURKEY_HUBS.slice(1);

const buildArcPath = (from: MapHub, to: MapHub) => {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  // Subtle northward arch for natural cartographic flow
  const lift = Math.min(95, dist * 0.22);
  const cx = mx;
  const cy = my - lift;
  return `M ${from.x} ${from.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
};

interface BysDynamicMapProps {
  interactive?: boolean;
  compact?: boolean;
  className?: string;
}

export const BysDynamicMap: React.FC<BysDynamicMapProps> = ({
  interactive = true,
  compact = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const [autoIndex, setAutoIndex] = useState(0);
  const [hoveredHubId, setHoveredHubId] = useState<string | null>(null);
  const [selectedHubId, setSelectedHubId] = useState<string | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 45,
    active: false,
  });

  // Gentle auto-cycle across regional hubs when idle so the map always feels alive
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || hoveredHubId || selectedHubId) return;

    const timer = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % REGIONAL_HUBS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [hoveredHubId, selectedHubId]);

  const activeHubId = hoveredHubId ?? selectedHubId ?? REGIONAL_HUBS[autoIndex].id;
  const activeHub = TURKEY_HUBS.find((h) => h.id === activeHubId) ?? HQ;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointerPos({ x, y, active: true });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setPointerPos((p) => ({ ...p, active: false }));
        setHoveredHubId(null);
      }}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#032018] select-none ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(ellipse 75% 70% at 50% 48%, rgba(16, 134, 80, 0.28) 0%, rgba(4, 36, 28, 0.94) 68%, rgba(2, 20, 15, 1) 100%)',
      }}
    >
      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34, 229, 117, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 229, 117, 0.1) 1px, transparent 1px)',
          backgroundSize: compact ? '28px 28px' : '38px 38px',
        }}
      />

      {/* Pointer-tracked emerald spotlight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointerPos.active ? 1 : 0.45,
          background: `radial-gradient(${compact ? '180px' : '260px'} circle at ${pointerPos.x}% ${pointerPos.y}%, rgba(34, 229, 117, 0.18) 0%, rgba(14, 122, 67, 0.05) 45%, transparent 72%)`,
        }}
      />

      {/* Exact Aspect-Locked Turkey Map & Live Animated SVG Network Overlay */}
      <div
        className={`relative w-full ${
          compact ? 'px-3 py-2.5' : 'px-4 pt-3 pb-10 sm:px-5 sm:pt-4 sm:pb-11'
        }`}
      >
        <div className="relative mx-auto aspect-[1134/564] w-full max-w-[540px]">
          {/* Transparent 81-Province + KKTC Emerald Map Layer */}
          <img
            src={turkeyBysMap}
            alt="Yeşilay Bilgi Yönetim Sistemi (BYS) 81 il ve KKTC dijital ağı haritası"
            referrerPolicy="no-referrer"
            className="pointer-events-none h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(34,229,117,0.18)]"
          />

          {/* Synchronized Vector Data Arcs & Interactive City Nodes */}
          <svg
            viewBox="0 0 1134 564"
            className="absolute inset-0 h-full w-full overflow-visible"
            role="img"
            aria-label="81 il ve KKTC canlı veri entegrasyon haritası"
          >
            <defs>
              <linearGradient id={`bysArc-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22E575" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#72FFAE" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#22E575" stopOpacity="0.55" />
              </linearGradient>
              <filter id={`bysGlow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ambient faint connections from HQ to all regional hubs */}
            {REGIONAL_HUBS.map((hub) => {
              const isActive = activeHub.id === hub.id;
              const d = buildArcPath(HQ, hub);
              const pathId = `bys-route-${uid}-${hub.id}`;
              return (
                <g key={hub.id}>
                  <path
                    id={pathId}
                    d={d}
                    fill="none"
                    stroke={isActive ? `url(#bysArc-${uid})` : '#22E575'}
                    strokeWidth={isActive ? 3.2 : 1.3}
                    strokeOpacity={isActive ? 0.95 : 0.2}
                    strokeDasharray={isActive ? '10 6' : '4 7'}
                    strokeLinecap="round"
                    className={isActive ? 'animate-bys-flow' : undefined}
                    filter={isActive ? `url(#bysGlow-${uid})` : undefined}
                    style={{ transition: 'stroke-opacity 220ms ease, stroke-width 220ms ease' }}
                  />

                  {/* Traveling luminous data orb along active route */}
                  {isActive && (
                    <circle
                      r="5.5"
                      fill="#A8FFCE"
                      filter={`url(#bysGlow-${uid})`}
                      className="bys-motion-orb"
                    >
                      <animateMotion dur="1.7s" repeatCount="indefinite" rotate="auto">
                        <mpath href={`#${pathId}`} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Interactive Regional Hub Nodes */}
            {TURKEY_HUBS.map((hub) => {
              const isActive = activeHub.id === hub.id;
              const isHq = Boolean(hub.isHQ);

              return (
                <g
                  key={`node-${hub.id}`}
                  transform={`translate(${hub.x}, ${hub.y})`}
                  onPointerEnter={
                    interactive
                      ? (e) => {
                          if (e.pointerType === 'mouse') setHoveredHubId(hub.id);
                        }
                      : undefined
                  }
                  onPointerLeave={
                    interactive
                      ? (e) => {
                          if (e.pointerType === 'mouse') setHoveredHubId(null);
                        }
                      : undefined
                  }
                  onClick={
                    interactive
                      ? (e) => {
                          e.stopPropagation();
                          setSelectedHubId((prev) => (prev === hub.id ? null : hub.id));
                        }
                      : undefined
                  }
                  role={interactive ? 'button' : undefined}
                  tabIndex={interactive ? 0 : undefined}
                  aria-label={interactive ? `${hub.city} — ${hub.region}` : undefined}
                  onKeyDown={
                    interactive
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedHubId((prev) => (prev === hub.id ? null : hub.id));
                          }
                        }
                      : undefined
                  }
                  className={interactive ? 'cursor-pointer outline-none' : undefined}
                >
                  {/* Generous invisible hit area for effortless hover/tap */}
                  {interactive && <circle r="24" fill="transparent" />}

                  {/* Expanding radar ring on HQ and active hub */}
                  {(isHq || isActive) && (
                    <circle
                      r={isHq ? 19 : 17}
                      fill="none"
                      stroke="#22E575"
                      strokeWidth={isHq ? 2.4 : 2}
                      className="animate-bys-radar"
                    />
                  )}

                  {/* Soft halo */}
                  <circle
                    r={isHq ? 12.5 : isActive ? 11.5 : 6.5}
                    fill="#22E575"
                    fillOpacity={isHq ? 0.34 : isActive ? 0.32 : 0.16}
                    style={{ transition: 'r 180ms ease, fill-opacity 180ms ease' }}
                  />

                  {/* Crisp glowing core node */}
                  <circle
                    r={isHq ? 7 : isActive ? 6.2 : 3.8}
                    fill={isHq ? '#FFFFFF' : isActive ? '#8BFFBE' : '#22E575'}
                    stroke="#04241C"
                    strokeWidth={isHq || isActive ? 2.2 : 1.2}
                    filter={isHq || isActive ? `url(#bysGlow-${uid})` : undefined}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Bottom Compact Active Hub Bar (Full Hero Mode) */}
      {!compact && (
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-2 rounded-xl border border-[#22E575]/20 bg-[#031B15]/85 px-2.5 py-1.5 backdrop-blur-md sm:inset-x-3.5 sm:bottom-3 sm:px-3.5 sm:py-2">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#22E575] shadow-[0_0_8px_#22E575]" />
            <span className="truncate font-display text-[12px] font-bold text-white sm:text-[12.5px]">
              {activeHub.city}
            </span>
            <span aria-hidden="true" className="hidden text-emerald-200/40 sm:inline">
              ·
            </span>
            <span className="hidden truncate text-[11.5px] font-medium text-emerald-100/80 sm:inline">
              {activeHub.region}
            </span>
          </div>
          <span className="shrink-0 font-display text-[10.5px] font-bold tracking-[0.06em] text-[#22E575] sm:text-[11px]">
            81 İL + KKTC
          </span>
        </div>
      )}
    </div>
  );
};
