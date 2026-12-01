import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Cpu,
  GraduationCap,
  Handshake,
  Trophy,
} from 'lucide-react';
import { EcosystemNetworkShowcase } from './EcosystemNetworkShowcase';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';

interface CollaborationsPageProps {
  onBackHome: () => void;
  onOpenContact: (subject?: string) => void;
}

const COLLABORATION_AREAS = [
  {
    number: '01',
    title: 'Kamu Kurumları ve Bakanlıklar',
    description:
      'Yeşilay’ın bağımlılıkla mücadele ve halk sağlığı misyonunu destekleyen ulusal veri entegrasyonları, güvenli kamu servisleri ve dijital farkındalık projeleri.',
    icon: Building2,
  },
  {
    number: '02',
    title: 'Üniversiteler ve Akademik Ar-Ge',
    description:
      'Önleyici sağlık, davranış bilimleri ve veri analitiği alanlarında akademi ile birlikte yürütülen bilimsel temelli yazılım ve Ar-Ge çalışmaları.',
    icon: GraduationCap,
  },
  {
    number: '03',
    title: 'Spor Federasyonları ve Gençlik',
    description:
      'Gençleri spora ve sağlıklı yaşama teşvik eden ulusal etkinlik, gönüllülük, turnuva ve kamp ekosistemlerine yönelik ortak dijital platformlar.',
    icon: Trophy,
  },
  {
    number: '04',
    title: 'Teknoloji ve İnovasyon Ekosistemi',
    description:
      'Toplumsal etki odaklı mobil uygulamalar, bulut mimarisi ve siber güvenlik çözümlerinde teknoloji girişimleri ve kurumlarla ortak geliştirme modelleri.',
    icon: Cpu,
  },
];

export const CollaborationsPage: React.FC<CollaborationsPageProps> = ({
  onBackHome,
  onOpenContact,
}) => {
  return (
    <div className="bg-white">
      {/* Dark Emerald Page Header with Institutional Bridge & Network Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <PageHeaderSilhouette variant="collaborations" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Sayfa yolu"
            className="flex flex-wrap items-center gap-2 text-[13px] text-emerald-100/75"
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
            <span className="font-semibold text-[#22E575]">İşbirliklerimiz</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 sm:mt-6 sm:gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12.5px] sm:tracking-[0.18em]">
                YEŞİLAY TEKNOLOJİ A.Ş. · İŞBİRLİKLERİMİZ
              </p>
              <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:mt-3 sm:text-[42px] lg:text-[48px] [text-wrap:balance]">
                Daha sağlıklı bir toplum için yeni işbirliklerine açığız
              </h1>
              <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/85 sm:mt-4 sm:text-[16.5px] sm:leading-[1.7]">
                Yeşilay’ın bir asırlık iyilik ve sağlıklı yaşam vizyonunu teknolojiyle büyütüyor; kamu kurumları, üniversiteler, federasyonlar ve teknoloji paydaşlarıyla ortak projeler üretiyoruz.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact('Kurumsal İşbirliği Talebi')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-6 py-3.5 text-[14.5px] font-bold text-[#04241C] shadow-[0_10px_28px_rgba(34,229,117,0.28)] transition-colors hover:bg-[#38EE86] whitespace-nowrap shrink-0 cursor-pointer sm:w-auto sm:self-start sm:px-7 lg:self-end"
            >
              <span>İşbirliği Başvurusu Yapın</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Four-Quadrant Orbital Ecosystem Showcase (Kamu · Toplum · Akademi · Özel Sektör) */}
      <section className="border-b border-emerald-950/8 bg-[#F6FAF7] py-7 sm:py-8 lg:py-6">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold tracking-[0.15em] text-[#0E7A43] sm:text-[10.5px]">
                PAYDAŞ EKOSİSTEMİMİZ
              </p>
              <h2 className="mt-1 font-display text-[22px] font-extrabold leading-[1.16] text-[#0D211B] sm:mt-0.5 sm:text-[24px] [text-wrap:balance]">
                Kamu, akademi, toplum ve özel sektörle ortak değer üretiyoruz
              </h2>
            </div>
            <p className="max-w-[360px] text-[13px] leading-[1.5] text-[#4C625A] sm:max-w-[340px] sm:text-[12px] sm:leading-[1.45]">
              Yeşilay Teknoloji merkezinde birleşen dörtlü işbirliği ağımızla toplumsal etkiyi sürdürülebilir dijital projelere dönüştürüyoruz.
            </p>
          </div>

          <div className="mt-4 sm:mt-3">
            <EcosystemNetworkShowcase />
          </div>
        </div>
      </section>

      {/* Concise Collaboration Areas */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
              ORTAKLIK ALANLARIMIZ
            </p>
            <h2 className="mt-2 font-display text-[24px] font-extrabold leading-[1.15] text-[#0D211B] sm:text-[36px] [text-wrap:balance]">
              Yeşilay değerleriyle buluşan sürdürülebilir teknoloji ortaklıkları
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4C625A] sm:text-[15.5px]">
              Toplumsal fayda oluşturan her fikirde kurumların dijital dönüşüm gücünü bir araya getiriyoruz.
            </p>
          </div>

          <div className="interactive-spotlight-grid mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
            {COLLABORATION_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.number}
                  className="interactive-spotlight-card group flex flex-col justify-between rounded-[20px] border border-emerald-950/10 bg-[#FAFDFB] p-5 hover:bg-white sm:rounded-[24px] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="interactive-icon-badge flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F6ED] text-[#0E7A43] sm:h-11 sm:w-11">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-[13px] font-bold text-[#0E7A43]/75 tabular-nums">
                        {area.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[18px] font-bold text-[#0D211B] transition-colors group-hover:text-[#085E33] sm:mt-5 sm:text-[20px]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.68] text-[#4C625A] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.7]">
                      {area.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open to New Collaborations CTA */}
      <section className="bg-white py-12 sm:py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl bg-[#04241C] p-6 text-white sm:p-11">
            <PageHeaderSilhouette variant="collaborations" subtle />
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12px]">
                  <Handshake className="h-4 w-4" />
                  <span>YENİ İŞBİRLİKLERİNE AÇIĞIZ</span>
                </div>
                <h2 className="mt-2.5 font-display text-[22px] font-extrabold leading-snug text-white sm:text-[32px]">
                  Birlikte toplumsal değer üreten bir proje geliştirelim
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-emerald-100/80 sm:text-[15px]">
                  Kurumunuzun hedeflerini Yeşilay’ın sağlıklı yaşam vizyonu ve teknoloji yetkinliğimizle buluşturmak için bize ulaşabilirsiniz.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenContact('Yeni İşbirliği Önerisi')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-7 py-3.5 text-[15px] font-bold text-[#04241C] shadow-[0_10px_28px_rgba(34,229,117,0.28)] transition-colors hover:bg-[#38EE86] whitespace-nowrap shrink-0 cursor-pointer sm:w-auto"
              >
                <span>İletişime Geçin</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
