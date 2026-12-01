import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Hash,
  MapPin,
  Phone,
} from 'lucide-react';
import { OFFICES } from '../data/siteData';
import { ContactSection } from './ContactSection';
import { HeadquartersMap } from './HeadquartersMap';
import { PageHeaderSilhouette } from './PageHeaderSilhouette';

interface ContactPageProps {
  prefilledSubject: string;
  onNotify: (message: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledSubject,
  onNotify,
}) => {
  return (
    <div className="bg-white">
      {/* Dark Emerald Page Header with Sepetçiler Kasrı Building Silhouette */}
      <section className="relative overflow-hidden bg-[#04241C] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <PageHeaderSilhouette variant="building" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          {/* Page Label */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-emerald-100/75 sm:text-[13px] lg:justify-start">
            <span className="font-semibold text-[#22E575]">İletişim</span>
          </div>

          <div className="mx-auto mt-4 max-w-3xl text-center sm:mt-6 lg:mx-0 lg:text-left">
            <h1 className="font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[48px] [text-wrap:balance]">
              Projeleriniz ve kurumsal iş birlikleri için yanınızdayız
            </h1>
            <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-[1.68] text-emerald-50/85 sm:mt-4 sm:text-[16.5px] sm:leading-[1.7] lg:mx-0">
              Yazılım geliştirme, dijital dönüşüm, ürün demosu veya kurumsal destek talepleriniz için iletişim formunu doldurabilir ya da ofislerimizle doğrudan bağlantı kurabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Office Switcher & Validated Corporate Inquiry Form */}
      <ContactSection prefilledSubject={prefilledSubject} onNotify={onNotify} />

      {/* Headquarters Location Overview & Useful Portals */}
      <section className="border-t border-emerald-950/8 bg-[#F6FAF7] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[12.5px]">
              GENEL MERKEZ VE KONUM
            </p>
            <h2 className="mt-2 font-display text-[24px] font-extrabold text-[#0D211B] sm:text-[32px]">
              Adres, İletişim ve Harita
            </h2>
          </div>

          <div className="mt-6 sm:mt-8">
            {OFFICES.map((office) => (
              <div
                key={office.id}
                className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-5 sm:p-7 lg:col-span-5">
                  <div>
                    <div className="text-[12px] font-semibold tracking-[0.06em] text-[#0E7A43]">
                      {office.badge}
                    </div>
                    <h3 className="mt-1.5 font-display text-[19px] font-bold leading-snug text-[#0D211B] sm:text-[20px]">
                      {office.name}
                    </h3>

                    <div className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-[#425951]">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                        <div>
                          <span className="font-semibold text-[#0D211B]">Adres: </span>
                          <span>
                            {office.address} {office.district}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Phone className="h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                        <div>
                          <span className="font-semibold text-[#18332B]">Telefon: </span>
                          <a
                            href={`tel:${office.phone.replace(/\s+/g, '')}`}
                            className="font-bold text-[#0E7A43] tabular-nums hover:text-[#04241C]"
                          >
                            {office.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Hash className="h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                        <div>
                          <span className="font-semibold text-[#18332B]">Kısa Kod: </span>
                          <span className="font-bold text-[#0E7A43] tabular-nums">
                            {office.shortCode}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Clock className="h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                        <span>{office.hours}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-emerald-950/8 pt-5">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${office.address} ${office.district}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04241C] px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#0B4B36] sm:w-auto"
                    >
                      <span>Google Haritalar’da Yol Tarifi Al</span>
                      <ArrowUpRight className="h-4 w-4 text-[#22E575]" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <HeadquartersMap
                    officeName={office.name}
                    officeAddress={office.address}
                    officeDistrict={office.district}
                    officePhone={office.phone}
                    officeHours={office.hours}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* External Portals Quick Strip */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-950/10 bg-white px-5 py-4 text-center sm:mt-8 sm:flex-row sm:px-6 sm:py-5 sm:text-left">
            <p className="text-[14.5px] font-medium text-[#30473F]">
              Kariyer fırsatları veya Yeşilay web platformları için resmi portallarımıza doğrudan erişebilirsiniz.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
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
