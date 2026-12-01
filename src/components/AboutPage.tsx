import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Compass,
  Heart,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CORE_VALUES, CoreValueIconKey, HERO_STATS } from '../data/siteData';
import { AboutSection } from './AboutSection';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';

interface AboutPageProps {
  onBackHome: () => void;
  onOpenAllServices: () => void;
  onOpenContact: () => void;
}

const VALUE_ICON_MAP: Record<CoreValueIconKey, React.FC<{ className?: string }>> = {
  heart: Heart,
  shield: ShieldCheck,
  lightbulb: Lightbulb,
  leaf: Leaf,
  users: Users,
  transparency: BarChart3,
};

const MILESTONES = [
  {
    year: '1920',
    title: 'Bir Asırlık Toplumsal Miras',
    detail:
      'Türkiye Yeşilay Cemiyeti’nin temelleri atıldı; bağımlılıkla mücadele ve halk sağlığı için kurumsal sorumluluk yolculuğu başladı.',
  },
  {
    year: '2018–2021',
    title: 'Ulusal Dijital Dönüşüm Hamlesi',
    detail:
      'Yeşil Dedektör, Bırakabilirsin ve YEDAM vaka süreçleri dijitalleştirilerek yüz binlerce vatandaşla doğrudan buluşturuldu.',
  },
  {
    year: '2022–2024',
    title: 'Kurumsal Ürün Ailesi ve Entegrasyon',
    detail:
      'Yeşilay Gönüllüyüz, Kamp Yönetim Sistemi (KYS) ve Bilgi Yönetim Sistemi (BYS) ile tüm saha ve şube operasyonları tek çatıda birleştirildi.',
  },
  {
    year: 'Bugün',
    title: 'Yeşilay Teknoloji A.Ş. Ekosistemi',
    detail:
      'Sepetçiler Kasrı ve Teknopark Ar-Ge ekiplerimizle 1M+ kullanıcıya ulaşan, yüksek güvenlikli ve insan odaklı teknolojiler geliştiriyoruz.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onBackHome,
  onOpenAllServices,
  onOpenContact,
}) => {
  return (
    <div className="bg-white">
      {/* Dark Emerald Page Header with Heritage & Digital Wave Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <PageHeaderSilhouette variant="heritage" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-emerald-100/75 sm:text-[13px]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-medium text-emerald-100/85 transition-colors hover:text-[#22E575] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Anasayfa</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#22E575]">Hakkımızda</span>
          </div>

          <div className="mt-5 grid grid-cols-1 items-end gap-7 sm:mt-6 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12.5px] sm:tracking-[0.18em]">
                KURUMSAL KİMLİK · YEŞİLAY TEKNOLOJİ A.Ş.
              </p>
              <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:mt-3 sm:text-[42px] lg:text-[48px] [text-wrap:balance]">
                İnsan odaklı teknolojiyle daha sağlıklı ve güçlü bir gelecek
              </h1>
              <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/85 sm:mt-5 sm:text-[16.5px] sm:leading-[1.7]">
                Yeşilay Teknoloji A.Ş., Türkiye Yeşilay Cemiyeti’nin köklü toplumsal misyonunu modern yazılım mühendisliği, veri analitiği ve yüksek güvenlikli bulut altyapılarıyla birleştiren teknoloji şirketidir.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-7 py-3.5 text-[14.5px] font-bold text-[#04241C] shadow-[0_10px_28px_rgba(34,229,117,0.28)] transition-all duration-150 hover:bg-[#38EE86] whitespace-nowrap shrink-0 sm:w-auto sm:text-[15px] cursor-pointer"
              >
                <span>Bizimle İletişime Geçin</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Institutional Key Metrics Strip */}
          <div className="mt-9 grid grid-cols-2 gap-5 border-t border-white/12 pt-6 sm:mt-12 sm:gap-6 sm:pt-8 lg:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.id}>
                <div className="font-display text-[26px] font-extrabold leading-none text-[#22E575] tabular-nums sm:text-[34px]">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="mt-1.5 text-[13px] font-medium text-emerald-100/80 sm:text-[13.5px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values & Institutional Engineering Standards */}
      <AboutSection onContactClick={onOpenContact} />

      {/* Core Corporate Values Grid (6 Pillars) */}
      <section className="border-y border-emerald-950/8 bg-[#F6FAF7] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D211B] sm:text-[38px]">
              Bizi Biz Yapan
              <span className="block text-[#0E7A43]">Temel Değerler</span>
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4C625A] sm:text-[15.5px]">
              Her projede bize yön veren ilkeler, bağımlılıklardan uzak sağlıklı bir toplum anlayışını merkeze alan teknoloji yaklaşımımızdan doğuyor.
            </p>
          </div>

          <div className="interactive-spotlight-grid mt-9 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {CORE_VALUES.map((item) => {
              const Icon = VALUE_ICON_MAP[item.iconKey];
              return (
                <div
                  key={item.id}
                  className="interactive-spotlight-card group rounded-[22px] border border-emerald-950/9 bg-white p-6 sm:p-7"
                >
                  <span className="interactive-icon-badge flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECF7F0] text-[#0E7A43]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[19px] font-bold text-[#0D211B] transition-colors group-hover:text-[#085E33]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4C625A]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones & Transformation Timeline */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
                YOLCULUĞUMUZ
              </p>
              <h2 className="mt-2 font-display text-[25px] font-extrabold text-[#0D211B] sm:text-[36px]">
                Kurumsal Birikimden Dijital Ekosisteme
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenAllServices}
              className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Tüm Hizmetlerimizi İncele</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="interactive-spotlight-grid mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((step) => (
              <div
                key={step.year}
                className="interactive-spotlight-card group rounded-[22px] border border-emerald-950/10 bg-[#FAFDFB] p-5 hover:bg-white sm:p-6"
              >
                <div className="font-display text-[22px] font-extrabold text-[#0E7A43] tabular-nums">
                  {step.year}
                </div>
                <h3 className="mt-3 font-display text-[17px] font-bold text-[#0D211B] transition-colors group-hover:text-[#085E33]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4C625A]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Institutional CTA Band */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#04241C] p-6 text-white sm:mt-16 sm:rounded-3xl sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12px]">
                <Compass className="h-4 w-4" />
                <span>KURUMSAL İŞ BİRLİĞİ</span>
              </div>
              <h3 className="mt-2.5 font-display text-[22px] font-extrabold leading-snug sm:text-[28px]">
                Dijital dönüşüm projelerinizi birlikte hayata geçirelim
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-emerald-100/80 sm:text-[15px]">
                Yazılım, entegrasyon, siber güvenlik ve danışmanlık çözümlerimiz hakkında detaylı bilgi almak için ekibimizle doğrudan iletişime geçebilirsiniz.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center shrink-0">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-6 py-3.5 text-[14.5px] font-bold text-[#04241C] transition-colors hover:bg-[#38EE86] whitespace-nowrap sm:w-auto cursor-pointer"
              >
                <span>İletişim Sayfası</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenAllServices}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:border-[#22E575] hover:text-[#22E575] whitespace-nowrap sm:w-auto cursor-pointer"
              >
                <span>Hizmet Kataloğu</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
