import React, { useEffect, useState } from 'react';
import { Check, Clock, Copy, Hash, MapPin, Phone, Send, X } from 'lucide-react';
import { OFFICES } from '../data/siteData';

interface ContactSectionProps {
  prefilledSubject: string;
  onNotify: (message: string) => void;
}

const SUBJECT_OPTIONS = [
  'Yazılım Geliştirme',
  'Dijital Platformlar',
  'Mobil Uygulamalar',
  'Sistem Entegrasyonu ve Destek',
  'Siber Güvenlik',
  'Bulut Hizmetleri',
  'Veri ve Analitik',
  'Proje Yönetimi',
  'BT Yönetişimi ve Danışmanlık',
  'Ürün Demosu / Kurumsal İş Birliği',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledSubject,
  onNotify,
}) => {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [kvkkModalOpen, setKvkkModalOpen] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeOffice = OFFICES[0];

  useEffect(() => {
    if (!prefilledSubject) return;
    const match = SUBJECT_OPTIONS.find((opt) =>
      opt.toLocaleLowerCase('tr-TR').includes(prefilledSubject.toLocaleLowerCase('tr-TR'))
    );
    if (match) {
      setSubject(match);
    } else {
      setSubject('Ürün Demosu / Kurumsal İş Birliği');
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `${prefilledSubject} kapsamında kurumsal bilgi ve görüşme talep ediyorum.`
      );
    }
    setSubmittedRef(null);
  }, [prefilledSubject]);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`${label} panoya kopyalandı.`);
    } catch {
      onNotify(`${label}: ${text}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError('Lütfen ad soyad, e-posta ve mesaj alanlarını eksiksiz doldurun.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    if (!kvkkAccepted) {
      setError('Devam etmek için KVKK Aydınlatma Metni onayını işaretlemeniz gerekmektedir.');
      return;
    }

    const refCode = `TLP-${Math.floor(100000 + Math.random() * 900000)}`;
    setError('');
    setSubmittedRef(refCode);
    onNotify(`Mesajınız (${refCode}) kurumsal iletişim ekibimize iletildi.`);
  };

  const handleReset = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setKvkkAccepted(false);
    setSubmittedRef(null);
    setError('');
  };

  return (
    <section id="iletisim" className="bg-white py-12 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Corporate Offices & Quick Contact */}
          <div className="lg:col-span-5">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-[#0E7A43] sm:text-[13px]">
              İLETİŞİM VE PROJE TALEBİ
            </p>
            <h2 className="mt-2.5 font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D211B] sm:mt-3 sm:text-[40px] [text-wrap:balance]">
              Bir sonraki dijital projenizi birlikte planlayalım
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#4C625A] sm:mt-4 sm:text-[15.5px]">
              Dijital dönüşüm, sistem entegrasyonu veya kurumsal iş birliği talepleriniz için uzman ekibimizle doğrudan iletişime geçebilirsiniz.
            </p>

            {/* Official Headquarters Contact Card */}
            <div className="mt-6 rounded-2xl border border-emerald-950/10 bg-[#F7FAF8] p-5 sm:mt-8 sm:rounded-3xl sm:p-7">
              <div className="text-[12px] font-semibold tracking-[0.06em] text-[#0E7A43] sm:text-[12.5px]">
                {activeOffice.badge}
              </div>
              <h3 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-[#0D211B] sm:text-[18px]">
                {activeOffice.name}
              </h3>

              <div className="mt-5 space-y-4 text-[14px] text-[#30473F] sm:text-[14.5px]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                  <div className="leading-relaxed">
                    <span className="font-semibold text-[#0D211B]">Adres: </span>
                    <span>
                      {activeOffice.address} {activeOffice.district}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                    <span>
                      <span className="font-semibold text-[#0D211B]">Telefon: </span>
                      <a
                        href={`tel:${activeOffice.phone.replace(/\s+/g, '')}`}
                        className="tabular-nums font-bold text-[#0E7A43] transition-colors hover:text-[#04241C]"
                      >
                        {activeOffice.phone}
                      </a>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeOffice.phone, 'Telefon numarası')}
                    aria-label="Telefon numarasını kopyala"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-[#0E7A43] transition-colors hover:bg-[#E4F5EB] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Kopyala</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <Hash className="h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                    <span>
                      <span className="font-semibold text-[#0D211B]">Kısa Kod: </span>
                      <span className="tabular-nums font-bold text-[#0E7A43]">
                        {activeOffice.shortCode}
                      </span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeOffice.shortCode, 'Kısa kod')}
                    aria-label="Kısa kodu kopyala"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-[#0E7A43] transition-colors hover:bg-[#E4F5EB] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Kopyala</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-4.5 w-4.5 shrink-0 text-[#0E7A43]" />
                  <span>{activeOffice.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Corporate Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-[0_16px_44px_rgba(4,36,28,0.05)] sm:rounded-3xl sm:p-9">
              {submittedRef ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0E7A43] text-white">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-[24px] font-extrabold text-[#0D211B]">
                    Talebiniz Başarıyla İletildi
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-[#4C625A]">
                    İlgili uzman ekibimiz talebinizi değerlendirerek en geç 1 iş günü içerisinde sizinle iletişime geçecektir.
                  </p>
                  <div className="mt-4 text-[13.5px] font-bold text-[#0E7A43] tabular-nums">
                    Takip Numarası: {submittedRef}
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 rounded-full bg-[#04241C] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#0B4B36] cursor-pointer"
                  >
                    Yeni Mesaj Gönder
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="font-display text-[20px] font-bold text-[#0D211B] sm:text-[22px]">
                      İletişim Formu
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#5B7068] sm:text-[14px]">
                      Proje kapsamı, iş birliği veya bilgi talebinizi aşağıdan paylaşabilirsiniz.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[#18332B]">
                        Ad Soyad *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Adınız ve soyadınız"
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-[16px] text-[#0D211B] sm:text-[14.5px] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-[13px] font-semibold text-[#18332B]">
                        Kurum / Şirket
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Kurum adı"
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-[16px] text-[#0D211B] sm:text-[14.5px] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[#18332B]">
                        E-posta Adresi *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@kurum.com.tr"
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-[16px] text-[#0D211B] sm:text-[14.5px] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-[13px] font-semibold text-[#18332B]">
                        Telefon
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+90 (5XX) XXX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-[16px] text-[#0D211B] sm:text-[14.5px] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-[13px] font-semibold text-[#18332B]">
                      Konu / Çözüm Alanı
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-[16px] text-[#0D211B] sm:text-[14.5px] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[#18332B]">
                      Mesajınız *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Proje hedeflerinizi, beklentilerinizi veya sorularınızı paylaşın..."
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-3 text-[16px] text-[#0D211B] sm:text-[14.5px] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="kvkk-check"
                      type="checkbox"
                      checked={kvkkAccepted}
                      onChange={(e) => setKvkkAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-emerald-950/25 accent-[#0E7A43] cursor-pointer"
                    />
                    <label htmlFor="kvkk-check" className="text-[13px] leading-relaxed text-[#4C625A]">
                      6698 sayılı KVKK kapsamında{' '}
                      <button
                        type="button"
                        onClick={() => setKvkkModalOpen(true)}
                        className="font-semibold text-[#0E7A43] underline underline-offset-2 hover:text-[#04241C] cursor-pointer"
                      >
                        Aydınlatma Metni
                      </button>
                      ’ni okudum ve iletişim talebimin değerlendirilmesi amacıyla kişisel verilerimin işlenmesini onaylıyorum.
                    </label>
                  </div>

                  {error && (
                    <p role="alert" className="text-[13.5px] font-semibold text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-7 py-3.5 text-[15px] font-bold text-[#04241C] shadow-[0_10px_24px_rgba(34,229,117,0.25)] transition-all duration-150 hover:bg-[#38EE86] sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Mesajı Gönder</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* KVKK Disclosure Modal */}
      {kvkkModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#031A14]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kvkk-modal-title"
          onClick={() => setKvkkModalOpen(false)}
        >
          <div
            className="max-h-[85dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="kvkk-modal-title" className="font-display text-[20px] font-bold text-[#0D211B]">
                KVKK Aydınlatma Metni
              </h3>
              <button
                type="button"
                onClick={() => setKvkkModalOpen(false)}
                aria-label="Kapat"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#4C625A] hover:bg-emerald-950/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#425951]">
              <p>
                Veri sorumlusu sıfatıyla <strong>Yeşilay Teknoloji A.Ş.</strong>, iletişim formu aracılığıyla paylaştığınız ad soyad, kurum bilgisi, e-posta, telefon ve mesaj içeriklerinizi yalnızca talebinizi yanıtlamak, teklif ve teknik bilgilendirme süreçlerini yürütmek amacıyla işler.
              </p>
              <p>
                Kişisel verileriniz 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 5. ve 6. maddelerinde belirtilen hukuki sebeplere dayanılarak ISO 27001 güvenlik standartlarına uygun ortamlarda muhafaza edilir ve izniniz olmaksızın üçüncü taraflarla paylaşılmaz.
              </p>
              <p>
                Kanunun 11. maddesi kapsamındaki haklarınıza ilişkin taleplerinizi <strong>kvkk@yesilayteknoloji.com.tr</strong> adresine iletebilirsiniz.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setKvkkAccepted(true);
                  setKvkkModalOpen(false);
                }}
                className="rounded-full bg-[#04241C] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#0B4B36] cursor-pointer"
              >
                Okudum ve Onaylıyorum
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
