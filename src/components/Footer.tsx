import React, { useState } from 'react';
import { ArrowRight, ArrowUp, Check, X } from 'lucide-react';
import { NAV_ITEMS, SERVICES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAboutPage: () => void;
  onOpenCollaborationsPage: () => void;
  onOpenContactPage: () => void;
  onOpenAllServices: () => void;
  onSelectService: (serviceId: string) => void;
  onNotify: (message: string) => void;
}

type LegalDocKey = 'kvkk' | 'cerez' | 'guvenlik';

const LEGAL_DOCS: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  kvkk: {
    title: 'Kişisel Verilerin Korunması Politikası (KVKK)',
    paragraphs: [
      'Yeşilay Teknoloji A.Ş. olarak 6698 sayılı Kişisel Verilerin Korunması Kanunu’na tam uyum çerçevesinde veri minimizasyonu, amaçla sınırlılık ve şeffaflık ilkelerini uygularız.',
      'Tüm kurumsal sistemlerimizde rol bazlı yetkilendirme, aktarım ve depolama aşamalarında güçlü şifreleme ile düzenli denetim mekanizmaları işletilmektedir.',
    ],
  },
  cerez: {
    title: 'Çerez Politikası',
    paragraphs: [
      'Web sitemizde yalnızca temel gezinme deneyimini, erişilebilirlik tercihlerini ve site performansını güvenli biçimde sürdüren zorunlu çerezler kullanılmaktadır.',
      'Tarayıcı ayarlarınız üzerinden çerez tercihlerinizi dilediğiniz zaman güncelleyebilirsiniz.',
    ],
  },
  guvenlik: {
    title: 'Bilgi Güvenliği Politikası (ISO 27001)',
    paragraphs: [
      'Bilgi varlıklarının gizliliğini, bütünlüğünü ve erişilebilirliğini korumak Yeşilay Teknoloji A.Ş.’nin temel kurumsal önceliğidir.',
      'Yazılım geliştirme yaşam döngüsünün her adımında güvenli kodlama standartları, düzenli sızma testleri ve iş sürekliliği tatbikatları gerçekleştirilir.',
    ],
  },
};

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenAboutPage,
  onOpenCollaborationsPage,
  onOpenContactPage,
  onOpenAllServices,
  onSelectService,
  onNotify,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalDocKey | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(newsletterEmail.trim())) {
      onNotify('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    onNotify('Teknoloji bültenimize aboneliğiniz tamamlandı.');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#031B15] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-9 sm:gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
            <a
              href="#anasayfa"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('anasayfa');
              }}
              aria-label="Yeşilay Teknoloji A.Ş. Anasayfa"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-emerald-100/75">
              İnsan odaklı teknolojilerle daha sağlıklı, bilinçli ve güçlü bir toplum için güvenli dijital çözümler geliştiriyoruz.
            </p>

            {/* Newsletter Subscription */}
            <div className="mt-6 w-full max-w-sm">
              <div className="text-[12.5px] font-semibold tracking-[0.08em] text-[#22E575]">
                TEKNOLOJİ BÜLTENİ
              </div>
              {subscribed ? (
                <div className="mt-3 inline-flex items-center justify-center gap-2 text-[14px] font-medium text-[#22E575] lg:justify-start">
                  <Check className="h-4 w-4" />
                  <span>Bülten aboneliğiniz onaylandı.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex gap-2" noValidate>
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="E-posta adresiniz"
                    aria-label="Bülten için e-posta adresiniz"
                    className="w-full min-w-0 rounded-full border border-white/15 bg-white/6 px-4 py-2.5 text-[16px] text-white placeholder:text-emerald-100/50 sm:text-[14px] focus:border-[#22E575] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Bültene abone ol"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#22E575] text-[#04241C] transition-colors hover:bg-[#38EE86] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Mobile 2-Column Wrapper for Kurumsal + Hizmetlerimiz */}
          <div className="grid grid-cols-2 gap-6 text-center sm:gap-8 lg:contents lg:text-left">
          {/* Kurumsal Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[14px] font-bold tracking-[0.04em] text-white">
              Kurumsal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'hizmetlerimiz' ? '#/hizmetler' : item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (item.external) return;
                      e.preventDefault();
                      if (item.id === 'hizmetlerimiz') {
                        onOpenAllServices();
                      } else if (item.id === 'hakkimizda') {
                        onOpenAboutPage();
                      } else if (item.id === 'isbirliklerimiz') {
                        onOpenCollaborationsPage();
                      } else if (item.id === 'iletisim') {
                        onOpenContactPage();
                      } else {
                        onNavigate(item.id);
                      }
                    }}
                    className="text-[14px] text-emerald-100/75 transition-colors hover:text-[#22E575]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hizmetlerimiz & Ürünlerimiz Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[14px] font-bold tracking-[0.04em] text-white">
              Hizmetlerimiz
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-y-2">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-center text-[13.5px] text-emerald-100/75 transition-colors hover:text-[#22E575] lg:text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenAllServices}
                  className="text-center text-[13.5px] font-semibold text-[#22E575] transition-colors hover:text-white lg:text-left cursor-pointer"
                >
                  Tüm Hizmetler →
                </button>
              </li>
              <li>
                <a
                  href="https://www.yesilay.org.tr/medya/web-siteleri/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-[13.5px] font-semibold text-emerald-100/90 transition-colors hover:text-[#22E575] lg:text-left"
                >
                  Yeşilay Web Siteleri →
                </a>
              </li>
            </ul>
          </div>
          </div>

          {/* Contact & Legal */}
          <div className="text-center lg:col-span-3 lg:text-left">
            <h3 className="font-display text-[13.5px] font-bold tracking-[0.04em] text-white">
              TÜRKİYE YEŞİLAY CEMİYETİ GENEL MERKEZİ
            </h3>
            <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-relaxed text-emerald-100/75 lg:mx-0">
              <span className="font-semibold text-white">Adres:</span> Türkiye Yeşilay Cemiyeti
              Sepetçiler Kasrı Kennedy Cad. No: 3 Sarayburnu PK: 34110 Fatih / İSTANBUL
            </p>
            <p className="mt-2.5 text-[14px] text-emerald-100/85 tabular-nums">
              <span className="font-semibold text-white">Telefon:</span>{' '}
              <a
                href="tel:4441920"
                className="font-semibold text-[#22E575] transition-colors hover:text-white"
              >
                444 1920
              </a>
            </p>
            <p className="mt-1 text-[14px] text-emerald-100/85 tabular-nums">
              <span className="font-semibold text-white">Kısa Kod:</span>{' '}
              <span className="font-semibold text-[#22E575]">192</span>
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[13px] text-emerald-100/70 lg:justify-start">
              <button
                type="button"
                onClick={() => setLegalModal('kvkk')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                KVKK
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('cerez')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Çerez Politikası
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('guvenlik')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Bilgi Güvenliği
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:mt-14 sm:flex-row sm:pt-7 sm:text-left">
          <p className="text-[13px] text-emerald-100/65">
            © {new Date().getFullYear()} Yeşilay Teknoloji A.Ş. Tüm hakları saklıdır.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-emerald-100/80 transition-colors hover:text-[#22E575] cursor-pointer"
          >
            <span>Yukarı Dön</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#02120E]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 text-[#0D211B] shadow-2xl sm:rounded-3xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[20px] font-bold">
                {LEGAL_DOCS[legalModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Kapat"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#4C625A] hover:bg-emerald-950/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-[#425951]">
              {LEGAL_DOCS[legalModal].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-full bg-[#04241C] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#0B4B36] cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
