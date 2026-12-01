import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Cpu,
  Layers,
  Lightbulb,
  Network,
  ShieldCheck,
  Users,
} from 'lucide-react';
import heroCleanBg from '../assets/images/hero_sepetciler_clean_1796103673693.jpg';
import { HERO_PILLARS, HERO_STATS, HeroPillar, StatItem } from '../data/siteData';

interface HeroSectionProps {
  onExploreSolutions: () => void;
  onExploreAbout: () => void;
  onSelectPillar: (serviceId: string) => void;
}

const PillarIcon: React.FC<{ iconKey: HeroPillar['iconKey'] }> = ({ iconKey }) => {
  switch (iconKey) {
    case 'layers':
      return <Layers className="h-5 w-5 text-[#0A7D43]" strokeWidth={2} />;
    case 'integration':
      return <Network className="h-5 w-5 text-[#0A7D43]" strokeWidth={2} />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-[#0A7D43]" strokeWidth={2} />;
    case 'people':
      return <Users className="h-5 w-5 text-[#0A7D43]" strokeWidth={2} />;
  }
};

const StatIcon: React.FC<{ iconKey: StatItem['iconKey'] }> = ({ iconKey }) => {
  switch (iconKey) {
    case 'projects':
      return <Users className="h-5 w-5 text-[#0E7A43]" strokeWidth={2} />;
    case 'institutions':
      return <Building2 className="h-5 w-5 text-[#0E7A43]" strokeWidth={2} />;
    case 'products':
      return <Lightbulb className="h-5 w-5 text-[#0E7A43]" strokeWidth={2} />;
    case 'users':
      return <Cpu className="h-5 w-5 text-[#0E7A43]" strokeWidth={2} />;
  }
};

const AnimatedStatValue: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || value <= 1) {
      setDisplayValue(value);
      return;
    }

    const el = elRef.current;
    if (!el) return;

    let frameId = 0;
    let started = false;

    const runAnimation = () => {
      if (started) return;
      started = true;
      const duration = 700;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.max(1, Math.round(eased * value)));
        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        }
      };

      frameId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value]);

  return (
    <div
      ref={elRef}
      className="font-display text-[24px] font-extrabold leading-none tracking-[-0.02em] text-[#04241C] sm:text-[32px] lg:text-[34px] tabular-nums"
    >
      {displayValue}
      <span className="text-[#0E7A43]">{suffix}</span>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSolutions,
  onExploreAbout,
  onSelectPillar,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle ambient glowing pixel & interactive constellation canvas layered over the hero sky
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    interface PixelNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      isSquare: boolean;
      pulsePhase: number;
    }

    const nodes: PixelNode[] = Array.from({ length: 22 }, (_, idx) => ({
      x: width * (0.34 + Math.random() * 0.56),
      y: height * (0.12 + Math.random() * 0.52),
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.1 - Math.random() * 0.16,
      size: idx < 6 ? 5 + Math.random() * 8 : 1.8 + Math.random() * 2.4,
      alpha: idx < 6 ? 0.12 + Math.random() * 0.18 : 0.22 + Math.random() * 0.35,
      isSquare: idx < 8,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    const pointer = { x: -999, y: -999, active: false };
    const parentEl = canvas.parentElement;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    parentEl?.addEventListener('pointermove', handlePointerMove, { passive: true });
    parentEl?.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.y < height * 0.09) {
          n.y = height * 0.66;
          n.x = width * (0.34 + Math.random() * 0.56);
        }
        if (n.x < width * 0.3) n.vx = Math.abs(n.vx);
        if (n.x > width * 0.94) n.vx = -Math.abs(n.vx);
      }

      for (let i = 6; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(34, 229, 117, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const distToPointer = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (distToPointer < 175) {
            ctx.strokeStyle = `rgba(34, 229, 117, ${(1 - distToPointer / 175) * 0.35})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const pulse = 0.72 + 0.28 * Math.sin(time * 0.0018 + n.pulsePhase);
        const a = n.alpha * pulse;
        if (n.isSquare) {
          ctx.fillStyle = `rgba(34, 229, 117, ${a})`;
          ctx.shadowColor = 'rgba(34, 229, 117, 0.45)';
          ctx.shadowBlur = 10;
          ctx.fillRect(n.x - n.size / 2, n.y - n.size / 2, n.size, n.size);
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = `rgba(148, 255, 193, ${a})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      parentEl?.removeEventListener('pointermove', handlePointerMove);
      parentEl?.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <section id="anasayfa" className="relative overflow-hidden bg-[#04241C] text-white">
      {/* ===================================================================
          UNIFIED HERO VISUAL STAGE
          Clean, text-free Sepetçiler Kasrı & emerald crescent artwork with
          real typography and 4-pillar card aligned identically to Navbar.
          =================================================================== */}
      <div className="relative min-h-[600px] w-full overflow-hidden sm:min-h-[680px] lg:min-h-[760px]">
        {/* Full-bleed pristine background artwork with vibrant daylight-dusk clarity */}
        <img
          src={heroCleanBg}
          alt="Sepetçiler Kasrı ve Yeşilay Teknoloji dijital hilal görseli"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[68%_center] sm:object-center brightness-[1.1] contrast-[1.05] saturate-[1.14]"
        />

        {/* Mobile readability scrim for portrait screens only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#031F18]/78 via-[#031F18]/58 to-[#031F18]/82 lg:hidden"
        />

        {/* Focused left-only text contrast scrim on desktop — completely transparent across crescent, building, and palm tree */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(3, 30, 23, 0.78) 0%, rgba(3, 32, 25, 0.54) 24%, rgba(4, 36, 28, 0.14) 39%, rgba(4, 36, 28, 0) 52%)',
          }}
        />

        {/* Subtle luminous emerald radiance enhancing the crescent arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse 36% 32% at 58% 24%, rgba(34, 229, 117, 0.22) 0%, rgba(34, 229, 117, 0.06) 52%, rgba(34, 229, 117, 0) 100%)',
          }}
        />

        {/* Soft bottom grounding fade preserving bright foliage and illuminated building arches */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(180deg, rgba(4, 36, 28, 0) 0%, rgba(4, 36, 28, 0.36) 100%)',
          }}
        />

        {/* Subtle interactive digital particles over the emerald crescent sky */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-75 lg:block"
        />

        {/* Content Container aligned 1:1 with Navbar */}
        <div className="relative z-10 mx-auto flex min-h-[600px] max-w-[1280px] flex-col justify-between px-4 pt-24 pb-8 sm:min-h-[680px] sm:px-6 sm:pt-32 sm:pb-10 lg:min-h-[760px] lg:px-10 lg:pt-36 lg:pb-12">
          {/* Centered Mobile / Left-Aligned Desktop Hero Copy & CTAs */}
          <div className="mx-auto my-auto max-w-[540px] py-4 text-center sm:py-6 lg:mx-0 lg:py-8 lg:text-left">
            <p className="text-[11.5px] font-semibold tracking-[0.2em] text-[#22E575] sm:text-[12.5px] sm:tracking-[0.22em]">
              DAHA SAĞLIKLI YARINLAR İÇİN
            </p>

            <h1 className="mt-3 font-display text-[34px] font-extrabold leading-[1.07] tracking-[-0.025em] text-white sm:mt-4 sm:text-[52px] lg:text-[58px]">
              Teknoloji ile
              <span className="block text-[#22E575]">Daha Güçlü</span>
              <span className="block">Bir Toplum</span>
            </h1>

            <p className="mx-auto mt-4 max-w-[470px] text-[15px] leading-[1.68] text-emerald-50/90 sm:mt-5 sm:text-[16.5px] sm:leading-[1.7] lg:mx-0">
              Yeşilay Teknoloji A.Ş. olarak insan odaklı teknolojilerle, daha sağlıklı,
              bilinçli ve güçlü bir toplum için dijital çözümler geliştiriyoruz.
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5 lg:justify-start">
              <button
                type="button"
                onClick={onExploreSolutions}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22E575] px-7 py-3.5 text-[14.5px] font-bold text-[#04241C] shadow-[0_12px_30px_rgba(34,229,117,0.32)] transition-colors hover:bg-[#38EE86] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Çözümlerimizi Keşfedin</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onExploreAbout}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-[#04241C]/45 px-6 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#22E575] hover:bg-white/12 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575]"
              >
                <span>Hakkımızda</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* 4-Pillar White Dock Card aligned identically to Navbar & Hero Copy */}
          <div className="mt-6 rounded-[20px] bg-white p-2 shadow-[0_24px_56px_rgba(2,18,14,0.38)] sm:rounded-[22px] sm:p-3">
            <div className="interactive-spotlight-grid grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  data-no-magnet
                  onClick={() => onSelectPillar(pillar.serviceId)}
                  className="interactive-spotlight-card group flex items-start gap-3 rounded-2xl border border-emerald-950/6 bg-[#FAFDFB] p-3.5 text-left hover:bg-white sm:gap-3.5 sm:p-4 lg:px-5 lg:py-4.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43]"
                >
                  <span className="interactive-icon-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF8F1] text-[#0A7D43] sm:h-11 sm:w-11">
                    <PillarIcon iconKey={pillar.iconKey} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[14.5px] font-bold text-[#0D211B] transition-colors group-hover:text-[#0E7A43] sm:text-[15px]">
                      {pillar.title}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-[#4C625A] sm:mt-1 sm:text-[13px]">
                      {pillar.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          DEDICATED IMPACT STATISTICS STRIP (aligned identically to Navbar)
          =================================================================== */}
      <div className="border-b border-emerald-950/10 bg-[#F4FAF6] text-[#0D211B]">
        <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8">
          <div className="interactive-spotlight-grid grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
            {HERO_STATS.map((stat) => (
              <div
                key={`impact-${stat.id}`}
                className="interactive-spotlight-card group flex items-center gap-3 rounded-2xl border border-emerald-950/8 bg-white px-3.5 py-3.5 shadow-[0_6px_18px_rgba(4,36,28,0.03)] sm:gap-4 sm:px-5 sm:py-4"
              >
                <span className="interactive-icon-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0E7A43]/15 bg-[#E6F7ED] text-[#0E7A43] sm:h-12 sm:w-12">
                  <StatIcon iconKey={stat.iconKey} />
                </span>
                <div className="min-w-0">
                  <AnimatedStatValue value={stat.value} suffix={stat.suffix} />
                  <div className="mt-1 text-[12px] font-semibold leading-snug text-[#455B53] sm:mt-1.5 sm:text-[13.5px]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
