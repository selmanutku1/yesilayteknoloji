import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Hash,
  MapPin,
  Phone,
} from 'lucide-react';
import { OFFICES } from '../data/siteData';
import { ContactSection } from './ContactSection';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';

interface ContactPageProps {
  prefilledSubject: string;
  onBackHome: () => void;
  onNotify: (message: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledSubject,
  onBackHome,
  onNotify,
}) => {
  return (
    <div className="bg-white">
      {/* Dark Emerald Page Header with Sepetçiler Kasrı Building Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <PageHeaderSilhouette variant="building" />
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
            <span className="font-semibold text-[#22E575]">İletişim</span>
          </div>

          <div className="mt-5 max-w-3xl sm:mt-6">
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12.5px] sm:tracking-[0.18em]">
              YEŞİLAY TEKNOLOJİ A.Ş. · İLETİŞİM
            </p>
            <h1 className="mt-2.5 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:mt-3 sm:text-[42px] lg:text-[48px] [text-wrap:balance]">
              Projeleriniz ve kurumsal iş birlikleri için yanınızdayız
            </h1>
            <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/85 sm:mt-4 sm:text-[16.5px] sm:leading-[1.7]">
              Yazılım geliştirme, dijital dönüşüm, ürün demosu veya kurumsal destek talepleriniz için iletişim formunu doldurabilir ya da ofislerimizle doğrudan bağlantı kurabilirsiniz.
            </p>
          </div>

          {/* Direct Quick-Contact Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/12 pt-6 sm:mt-10 sm:grid-cols-3 sm:pt-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22E575]/15 text-[#22E575]">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <div>
                <div className="text-[12px] font-semibold tracking-[0.08em] text-emerald-100/65">
                  TELEFON
                </div>
                <a
                  href={`tel:${OFFICES[0].phone.replace(/\s+/g, '')}`}
                  className="mt-0.5 inline-block font-display text-[17px] font-bold text-[#22E575] tabular-nums transition-colors hover:text-white"
                >
                  {OFFICES[0].phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22E575]/15 text-[#22E575]">
                <Hash className="h-4.5 w-4.5" />
              </span>
              <div>
                <div className="text-[12px] font-semibold tracking-[0.08em] text-emerald-100/65">
                  KISA KOD
                </div>
                <div className="mt-0.5 font-display text-[17px] font-bold text-[#22E575] tabular-nums">
                  {OFFICES[0].shortCode}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22E575]/15 text-[#22E575]">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <div>
                <div className="text-[12px] font-semibold tracking-[0.08em] text-emerald-100/65">
                  ADRES
                </div>
                <div className="mt-0.5 text-[14.5px] font-semibold leading-snug text-white">
                  Sepetçiler Kasrı, Sarayburnu, {OFFICES[0].district}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Office Switcher & Validated Corporate Inquiry Form */}
      <ContactSection prefilledSubject={prefilledSubject} onNotify={onNotify} />

      {/* Headquarters Location Overview & Useful Portals */}
      <section className="border-t border-emerald-950/8 bg-[#F6FAF7] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
              GENEL MERKEZ
            </p>
            <h2 className="mt-2 font-display text-[24px] font-extrabold text-[#0D211B] sm:text-[32px]">
              Adres ve İletişim Bilgileri
            </h2>
          </div>

          <div className="mt-6 sm:mt-8">
            {OFFICES.map((office) => (
              <div
                key={office.id}
                className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-5 sm:p-8"
              >
                <div>
                  <h3 className="font-display text-[20px] font-bold text-[#0D211B]">
                    {office.name}
                  </h3>
                  <div className="mt-4 flex items-start gap-2.5 text-[15px] leading-relaxed text-[#425951]">
                    <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                    <div>
                      <span className="font-semibold text-[#0D211B]">Adres: </span>
                      <span>
                        {office.address} {office.district}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-emerald-950/8 pt-5 text-[14.5px]">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <div>
                      <span className="font-semibold text-[#18332B]">Telefon: </span>
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, '')}`}
                        className="font-bold text-[#0E7A43] tabular-nums hover:text-[#04241C]"
                      >
                        {office.phone}
                      </a>
                    </div>
                    <div>
                      <span className="font-semibold text-[#18332B]">Kısa Kod: </span>
                      <span className="font-bold text-[#0E7A43] tabular-nums">
                        {office.shortCode}
                      </span>
                    </div>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${office.address} ${office.district}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#0E7A43] transition-colors hover:text-[#04241C]"
                  >
                    <span>Haritada Görüntüle</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* External Portals Quick Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-950/10 bg-white px-5 py-4 sm:mt-8 sm:px-6 sm:py-5">
            <p className="text-[14.5px] font-medium text-[#30473F]">
              Kariyer fırsatları veya Yeşilay web platformları için resmi portallarımıza doğrudan erişebilirsiniz.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://kariyer.yesilay.org.tr/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0E7A43] hover:text-[#04241C]"
              >
                <span>Yeşilay Kariyer</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span aria-hidden="true" className="text-emerald-950/20">
                |
              </span>
              <a
                href="https://www.yesilay.org.tr/medya/web-siteleri/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0E7A43] hover:text-[#04241C]"
              >
                <span>Yeşilay Web Siteleri</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
