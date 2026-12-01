import React, { useId, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Compass,
  Globe2,
  Heart,
  Layers,
  Leaf,
  Lightbulb,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ABOUT_TABS, CORE_VALUES, CoreValueIconKey } from '../data/siteData';

interface AboutSectionProps {
  onContactClick: () => void;
  onOpenAboutPage?: () => void;
}

interface PillarCardDetail {
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}

interface ExecutiveChapterMeta {
  shortLabel: string;
  roleSubtitle: string;
  anchorEyebrow: string;
  anchorStat?: string;
  anchorCaption: string;
  manifestoQuote: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  pillarsEyebrow: string;
  icon: React.FC<{ className?: string }>;
  pillars: PillarCardDetail[];
}

const VALUE_ICON_MAP: Record<CoreValueIconKey, React.FC<{ className?: string }>> = {
  heart: Heart,
  shield: ShieldCheck,
  lightbulb: Lightbulb,
  leaf: Leaf,
  users: Users,
  transparency: BarChart3,
};

const CHAPTER_META: Record<string, ExecutiveChapterMeta> = {
  misyon: {
    shortLabel: 'Misyonumuz',
    roleSubtitle: 'Varoluş Amacımız',
    anchorEyebrow: 'İNSAN ODAKLI MÜHENDİSLİK',
    anchorStat: '100+ Yıllık',
    anchorCaption: 'Toplumsal birikimi geleceğin dijital mimarisine taşıyoruz',
    manifestoQuote:
      'Yalnızca yazılım geliştirmiyoruz; her satır kodla bir insanın daha sağlıklı, bilinçli ve özgür bir yaşama ulaşmasına güç katıyoruz.',
    headlinePrefix: 'Toplumsal faydayı ',
    headlineHighlight: 'sürdürülebilir mühendislikle',
    headlineSuffix: ' büyütüyoruz',
    pillarsEyebrow: 'STRATEJİK TAAHHÜTLERİMİZ',
    icon: Compass,
    pillars: [
      {
        title: 'Ulusal Ölçekli Erişim',
        description:
          'Kamu ve sivil toplum ölçeğinde yüksek erişilebilirlikli dijital hizmetler sunuyoruz',
        icon: Users,
      },
      {
        title: 'Etik Veri Mahremiyeti',
        description:
          'Kişisel verilerin gizliliğini merkeze alan etik mühendislik ilkeleriyle hareket ediyoruz',
        icon: Lock,
      },
      {
        title: 'Yerli & Kalıcı Mimari',
        description:
          'Ölçeklenebilir, yerli ve uzun ömürlü kurumsal yazılım ürünleri üretiyoruz',
        icon: Layers,
      },
    ],
  },
  vizyon: {
    shortLabel: 'Vizyonumuz',
    roleSubtitle: 'Küresel Öncülüğümüz',
    anchorEyebrow: 'KÜRESEL SOSYAL ETKİ AĞI',
    anchorStat: '81 İl · 90+ Ülke',
    anchorCaption: 'Ulusal ve uluslararası sağlıklı yaşam ekosistemlerinde öncü güç',
    manifestoQuote:
      'Bir asırlık toplumsal öncülüğümüzü teknolojiyle büyütüyor; ulusal ve uluslararası sosyal etki standartlarına yön veriyoruz.',
    headlinePrefix: 'İnsan odaklı ',
    headlineHighlight: 'sosyal etki teknolojilerine',
    headlineSuffix: ' küresel ölçekte yön veriyoruz',
    pillarsEyebrow: 'STRATEJİK TAAHHÜTLERİMİZ',
    icon: Globe2,
    pillars: [
      {
        title: 'Küresel Platform Ağı',
        description:
          'Uluslararası Yeşilay ağlarına ölçeklenen çok dilli kurumsal platform mimarisi',
        icon: Network,
      },
      {
        title: 'Akıllı Önleme Araçları',
        description:
          'Yapay zeka destekli erken önleme ve kişiselleştirilmiş dijital destek sistemleri',
        icon: Sparkles,
      },
      {
        title: 'Kesintisiz Altyapı',
        description:
          'Yüksek süreklilik disipliniyle çalışan modern hibrit bulut ve veri standartları',
        icon: Server,
      },
    ],
  },
  degerler: {
    shortLabel: 'Değerlerimiz',
    roleSubtitle: 'Temel İlkelerimiz',
    anchorEyebrow: 'KURUMSAL KÜLTÜRÜMÜZ',
    anchorCaption: 'Bağımlılıklardan uzak sağlıklı bir toplum için teknoloji anlayışımız',
    manifestoQuote:
      'Her projede bize yön veren ilkeler, bağımlılıklardan uzak sağlıklı bir toplum anlayışını merkeze alan teknoloji yaklaşımımızdan doğuyor.',
    headlinePrefix: 'Bizi Biz Yapan ',
    headlineHighlight: 'Temel Değerler',
    headlineSuffix: '',
    pillarsEyebrow: 'TEMEL DEĞERLERİMİZ',
    icon: ShieldCheck,
    pillars: CORE_VALUES.map((val) => ({
      title: val.title,
      description: val.description,
      icon: VALUE_ICON_MAP[val.iconKey],
    })),
  },
};

export const AboutSection: React.FC<AboutSectionProps> = ({
  onContactClick,
  onOpenAboutPage,
}) => {
  const [activeTabId, setActiveTabId] = useState(ABOUT_TABS[0].id);
  const uid = useId().replace(/:/g, '');
  const crescentGradId = `aboutCrescent-${uid}`;

  const activeIndex = Math.max(
    0,
    ABOUT_TABS.findIndex((t) => t.id === activeTabId)
  );
  const currentTab = ABOUT_TABS[activeIndex] ?? ABOUT_TABS[0];
  const currentMeta = CHAPTER_META[currentTab.id] ?? CHAPTER_META.misyon;
  const ActiveChapterIcon = currentMeta.icon;

  return (
    <section id="hakkimizda" className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Editorial Manifesto Header */}
        <div className="mx-auto max-w-4xl border-b border-emerald-950/10 pb-8 text-center sm:pb-10">
          <div className="inline-flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-[#0E7A43]/40 sm:w-7" />
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#0E7A43] sm:text-[12.5px] sm:tracking-[0.18em]">
              KURUMSAL YAKLAŞIMIMIZ
            </p>
            <span aria-hidden="true" className="h-px w-6 bg-[#0E7A43]/40 sm:w-7" />
          </div>

          <h2 className="mt-3.5 font-display text-[26px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#0D211B] sm:mt-4 sm:text-[40px] lg:text-[44px] [text-wrap:balance]">
            Bir asırlık{' '}
            <span className="text-[#0E7A43]">toplumsal sorumluluğu</span>
            <br className="hidden md:inline" /> geleceğin{' '}
            <span className="relative inline-block text-[#0E7A43]">
              yazılım mimarisiyle
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-gradient-to-r from-[#0E7A43]/20 via-[#22E575]/85 to-[#0E7A43]/20"
              />
            </span>{' '}
            buluşturuyoruz
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-[1.72] text-[#455B53]">
            Yeşilay’ın köklü toplumsal misyonunu modern mühendislik disipliniyle birleştirerek ulusal ölçekte güvenilir, erişilebilir ve sürdürülebilir dijital platformlar inşa ediyoruz.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
            {onOpenAboutPage && (
              <button
                type="button"
                onClick={onOpenAboutPage}
                className="group inline-flex items-center gap-2 text-[14.5px] font-bold text-[#04241C] transition-colors hover:text-[#0E7A43] whitespace-nowrap cursor-pointer"
              >
                <span>Hakkımızda sayfasını inceleyin</span>
                <ArrowRight className="h-4 w-4 text-[#0E7A43] transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            )}
            {onOpenAboutPage && (
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-emerald-950/15 sm:inline-block"
              />
            )}
            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] whitespace-nowrap cursor-pointer"
            >
              <span>İletişime geçin</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Executive Neuro-Marketing Dual-Stage Architecture (Authority Anchor + Rational Proof) */}
        <div className="mt-10 overflow-hidden rounded-[28px] border border-emerald-950/12 bg-white shadow-[0_24px_64px_rgba(4,36,28,0.08)]">
          {/* Top 3-Chapter Executive Selector Rail */}
          <div
            role="tablist"
            aria-label="Misyon, Vizyon ve Değerler"
            className="grid grid-cols-1 border-b border-emerald-300/15 bg-[#031F18] sm:grid-cols-3"
          >
            {ABOUT_TABS.map((tab, idx) => {
              const selected = tab.id === activeTabId;
              const meta = CHAPTER_META[tab.id] ?? CHAPTER_META.misyon;
              const TabIcon = meta.icon;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  data-no-magnet
                  aria-selected={selected}
                  onClick={() => setActiveTabId(tab.id)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActiveTabId(tab.id);
                  }}
                  className={`group relative flex items-center justify-between gap-3 px-4 py-3.5 text-left transition-all duration-200 sm:px-7 sm:py-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#22E575] ${
                    idx > 0 ? 'border-t border-emerald-300/10 sm:border-t-0 sm:border-l' : ''
                  } ${
                    selected
                      ? 'bg-[#062E23] text-white'
                      : 'bg-transparent text-emerald-100/65 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                        selected
                          ? 'bg-[#22E575] text-[#04241C] shadow-[0_8px_20px_rgba(34,229,117,0.3)]'
                          : 'bg-white/[0.06] text-emerald-200/75 group-hover:bg-white/10 group-hover:text-[#22E575]'
                      }`}
                    >
                      <TabIcon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-display text-[11.5px] font-bold tabular-nums ${
                            selected ? 'text-[#22E575]' : 'text-emerald-200/50'
                          }`}
                        >
                          {num}
                        </span>
                        <span className="truncate font-display text-[16px] font-extrabold tracking-[-0.01em]">
                          {meta.shortLabel}
                        </span>
                      </div>
                      <div
                        className={`mt-0.5 truncate text-[12px] font-medium ${
                          selected ? 'text-emerald-100/80' : 'text-emerald-200/45'
                        }`}
                      >
                        {meta.roleSubtitle}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      selected
                        ? 'translate-x-0.5 text-[#22E575]'
                        : 'text-emerald-200/35 group-hover:translate-x-0.5 group-hover:text-emerald-100/75'
                    }`}
                  />

                  {/* Active Bottom Luminous Emerald Progress Bar */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] transition-opacity duration-200 ${
                      selected
                        ? 'bg-gradient-to-r from-[#14B85A] via-[#22E575] to-[#72FFAE] opacity-100'
                        : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Unified Dual-Hemisphere Executive Content Stage */}
          <div
            key={currentTab.id}
            role="tabpanel"
            className="animate-tab-enter grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT PANEL: Deep-Emerald Emotional & Institutional Authority Anchor */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#04241C] via-[#052D22] to-[#031A14] p-5 text-white sm:p-9 lg:col-span-5 lg:p-10">
              {/* Subtle Ambient Emerald Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#22E575]/14 blur-3xl"
              />

              {/* Subtle Architectural Yeşilay Hilal Watermark */}
              <svg
                viewBox="0 0 240 240"
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 opacity-[0.09] sm:h-60 sm:w-60"
              >
                <defs>
                  <linearGradient id={crescentGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#72FFAE" />
                    <stop offset="100%" stopColor="#14B85A" />
                  </linearGradient>
                </defs>
                <circle
                  cx="120"
                  cy="120"
                  r="106"
                  fill="none"
                  stroke="#22E575"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <g transform="translate(52, 46) scale(3.5)">
                  <path
                    d="M34.8 9.2C31.7 6.8 27.8 5.4 23.6 5.4C14.1 5.4 6.4 12.9 6.4 22.1C6.4 31.3 14.1 38.8 23.6 38.8C28.4 38.8 32.7 36.9 35.8 33.8C32.7 35.2 29.2 35.6 25.6 34.7C18.5 32.9 14.1 25.9 15.8 18.8C17.2 13.1 22.2 9.1 27.9 8.7C30.3 8.5 32.7 8.7 34.8 9.2Z"
                    fill={`url(#${crescentGradId})`}
                  />
                </g>
              </svg>

              <div className="relative z-10 text-center lg:text-left">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#22E575]">
                  {currentMeta.anchorEyebrow}
                </p>

                {/* High-Impact Authority Metric Anchor */}
                {currentMeta.anchorStat && (
                  <div className="mt-3.5 font-display text-[30px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:mt-4 sm:text-[42px] tabular-nums">
                    {currentMeta.anchorStat}
                  </div>
                )}
                <p
                  className={`${
                    currentMeta.anchorStat
                      ? 'mt-2 text-[13.5px] text-emerald-100/80 sm:text-[14px]'
                      : 'mt-4 text-[15px] text-emerald-50/90 sm:text-[16px]'
                  } mx-auto max-w-sm font-medium leading-relaxed lg:mx-0`}
                >
                  {currentMeta.anchorCaption}
                </p>

                {/* Emotional Manifesto Quote separated by hairline divider */}
                <div className="mt-5 border-t border-emerald-300/15 pt-5 sm:mt-7 sm:pt-6">
                  <p className="font-display text-[15.5px] font-semibold leading-[1.58] text-emerald-50/95 sm:text-[17.5px] sm:leading-[1.6]">
                    “{currentMeta.manifestoQuote}”
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-emerald-300/12 pt-4 sm:mt-8 sm:pt-5 lg:justify-between">
                <span className="text-[11px] font-semibold tracking-[0.12em] text-emerald-200/60 sm:text-[11.5px]">
                  YEŞİLAY TEKNOLOJİ A.Ş.
                </span>
                {onOpenAboutPage && (
                  <button
                    type="button"
                    onClick={onOpenAboutPage}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-bold text-[#22E575] transition-colors hover:text-white whitespace-nowrap cursor-pointer"
                  >
                    <span>Kurumsal Hikayemiz</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT PANEL: High-Contrast Rational Proof & Structured Commitments */}
            <div className="flex flex-col justify-between bg-white p-5 sm:p-9 lg:col-span-7 lg:p-10">
              <div>
                <div className="text-center lg:text-left">
                  <div className="flex items-center justify-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] text-[#0E7A43] lg:justify-start">
                    <ActiveChapterIcon className="h-4 w-4" />
                    <span className="tabular-nums">
                      {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentTab.label.toLocaleUpperCase('tr-TR')}</span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0D211B] sm:text-[30px] [text-wrap:balance]">
                    {currentMeta.headlinePrefix}
                    <span className="text-[#0E7A43]">
                      {currentMeta.headlineHighlight}
                    </span>
                    {currentMeta.headlineSuffix}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.78] text-[#425951] sm:text-[15.5px]">
                    {currentTab.body}
                  </p>
                </div>

                {/* Structured Commitment / Core Values Cards */}
                <div className="mt-7">
                  <p className="text-center text-[11.5px] font-semibold tracking-[0.15em] text-[#5B7068] lg:text-left">
                    {currentMeta.pillarsEyebrow}
                  </p>

                  <div
                    className={`interactive-spotlight-grid mt-3.5 grid gap-3 ${
                      currentMeta.pillars.length > 3
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-3 sm:gap-3.5'
                    }`}
                  >
                    {currentMeta.pillars.map((pillar, idx) => {
                      const PillarIcon = pillar.icon;
                      const isCompactValues = currentMeta.pillars.length > 3;
                      return (
                        <div
                          key={pillar.title}
                          className={`interactive-spotlight-card group rounded-2xl border border-emerald-950/9 bg-[#F7FBF8] hover:bg-white ${
                            isCompactValues ? 'p-3.5' : 'p-4'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="interactive-icon-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E4F6EC] text-[#0E7A43]">
                              <PillarIcon className="h-4 w-4" />
                            </span>
                            {!isCompactValues && (
                              <span className="font-display text-[11.5px] font-bold text-[#0E7A43]/65 tabular-nums">
                                0{idx + 1}
                              </span>
                            )}
                          </div>
                          <h4 className="mt-3 font-display text-[14.5px] font-extrabold leading-snug text-[#0D211B] transition-colors group-hover:text-[#085E33]">
                            {pillar.title}
                          </h4>
                          <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#4C625A]">
                            {pillar.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Institutional Credibility Signature & Low-Friction CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-emerald-950/8 pt-5 lg:justify-between">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] font-semibold text-[#4C625A] lg:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E7A43]" aria-hidden="true" />
                    ISO 27001 Disiplini
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E7A43]" aria-hidden="true" />
                    KVKK Uyumlu Mimari
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E7A43]" aria-hidden="true" />
                    WCAG AA Erişilebilirlik
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] whitespace-nowrap cursor-pointer"
                >
                  <span>Birlikte Değer Üretelim</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
