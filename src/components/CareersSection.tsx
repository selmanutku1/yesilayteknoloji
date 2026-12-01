import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronDown, X } from 'lucide-react';
import { CAREERS, CareerItem } from '../data/siteData';

interface CareersSectionProps {
  highlightedCareerId: string | null;
  onApplicationSubmitted: (message: string) => void;
}

const DEPARTMENTS = [
  'Tümü',
  'Yazılım Geliştirme',
  'Sistem & Güvenlik',
  'Veri & Analitik',
  'Ürün & Tasarım',
] as const;

export const CareersSection: React.FC<CareersSectionProps> = ({
  highlightedCareerId,
  onApplicationSubmitted,
}) => {
  const [selectedDept, setSelectedDept] = useState<(typeof DEPARTMENTS)[number]>('Tümü');
  const [expandedId, setExpandedId] = useState<string | null>(CAREERS[0].id);
  const [applyingRole, setApplyingRole] = useState<CareerItem | null>(null);

  // Application form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (highlightedCareerId) {
      setSelectedDept('Tümü');
      setExpandedId(highlightedCareerId);
    }
  }, [highlightedCareerId]);

  useEffect(() => {
    if (!applyingRole) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setApplyingRole(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyingRole]);

  const filteredCareers =
    selectedDept === 'Tümü'
      ? CAREERS
      : CAREERS.filter((c) => c.department === selectedDept);

  const openApplication = (role: CareerItem) => {
    setApplyingRole(role);
    setFormError('');
    setSubmittedRef(null);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setFormError('Lütfen ad soyad ve geçerli bir e-posta adresi girin.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setFormError('Lütfen geçerli formatta bir e-posta adresi girin.');
      return;
    }

    const refCode = `YT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    setFormError('');
    onApplicationSubmitted(
      `${applyingRole?.title} başvurunuz (${refCode}) başarıyla alındı.`
    );
  };

  const resetAndClose = () => {
    setApplyingRole(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setPortfolioUrl('');
    setCoverNote('');
    setFormError('');
    setSubmittedRef(null);
  };

  return (
    <section
      id="kariyer"
      className="border-b border-emerald-950/6 bg-[#F6FAF7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header & Department Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.14em] text-[#0E7A43]">
              KARİYER VE EKİBİMİZ
            </p>
            <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D211B] sm:text-[40px] [text-wrap:balance]">
              Anlamlı bir misyon için kod yazan mühendislik ekibimize katılın
            </h2>
            <a
              href="https://kariyer.yesilay.org.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0E7A43] transition-colors hover:text-[#04241C]"
            >
              <span>Yeşilay Kariyer Portalına Git (kariyer.yesilay.org.tr)</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Departman filtresi"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E7F1EB] p-1"
          >
            {DEPARTMENTS.map((dept) => {
              const isSelected = selectedDept === dept;
              return (
                <button
                  key={dept}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDept(dept)}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] ${
                    isSelected
                      ? 'bg-white text-[#04241C] shadow-sm'
                      : 'text-[#4B635B] hover:text-[#04241C]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Positions Accordion List */}
        <div className="mt-12 divide-y divide-emerald-950/10 rounded-3xl border border-emerald-950/10 bg-white">
          {filteredCareers.map((role) => {
            const isExpanded = expandedId === role.id;
            return (
              <div key={role.id} className="transition-colors">
                <div className="flex flex-col justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : role.id)}
                    aria-expanded={isExpanded}
                    className="flex flex-1 items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43] rounded-lg"
                  >
                    <div>
                      <h3 className="font-display text-[19px] font-bold text-[#0D211B]">
                        {role.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-[#536860]">
                        <span className="font-semibold text-[#0E7A43]">{role.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.workModel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.level}</span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-[#536860] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#0E7A43]' : ''
                      }`}
                    />
                  </button>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => openApplication(role)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#04241C] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0B4B36] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7A43]"
                    >
                      <span>Başvur</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#22E575]" />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-emerald-950/6 bg-[#FAFDFB] px-6 py-6 sm:px-8">
                    <p className="max-w-3xl text-[15px] leading-relaxed text-[#384F47]">
                      {role.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="text-[12px] font-bold tracking-[0.08em] text-[#0D211B]">
                          ARANAN YETKİNLİKLER
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {role.requirements.map((req) => (
                            <li
                              key={req}
                              className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#425951]"
                            >
                              <Check className="mt-1 h-4 w-4 shrink-0 text-[#0E7A43]" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-[12px] font-bold tracking-[0.08em] text-[#0D211B]">
                          SORUMLULUKLAR
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {role.responsibilities.map((resp) => (
                            <li
                              key={resp}
                              className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#425951]"
                            >
                              <Check className="mt-1 h-4 w-4 shrink-0 text-[#0E7A43]" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Job Application Modal */}
      {applyingRole && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#031A14]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          onClick={resetAndClose}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-emerald-950/15 bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[12.5px] font-semibold text-[#0E7A43]">
                  Pozisyon Başvurusu · {applyingRole.department}
                </div>
                <h3
                  id="career-modal-title"
                  className="mt-1 font-display text-[22px] font-extrabold text-[#0D211B]"
                >
                  {applyingRole.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Başvuru formunu kapat"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#4C625A] transition-colors hover:bg-emerald-950/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-6 rounded-2xl bg-[#ECF8F1] p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0E7A43] text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="mt-4 font-display text-[19px] font-bold text-[#04241C]">
                  Başvurunuz Alındı
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#354E45]">
                  İnsan Kaynakları ve teknik değerlendirme ekibimiz başvurunuzu inceleyerek en kısa sürede sizinle iletişime geçecektir.
                </p>
                <div className="mt-3 text-[13px] font-bold text-[#0E7A43] tabular-nums">
                  Başvuru Referans No: {submittedRef}
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 rounded-full bg-[#04241C] px-6 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0B4B36] cursor-pointer"
                >
                  Tamam
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label className="block text-[13px] font-semibold text-[#18332B]">
                    Ad Soyad *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Örn. Ahmet Yılmaz"
                    className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-[14.5px] text-[#0D211B] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#18332B]">
                      E-posta *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ad.soyad@ornek.com"
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-[14.5px] text-[#0D211B] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#18332B]">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-[14.5px] text-[#0D211B] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#18332B]">
                    LinkedIn veya GitHub Profili
                  </label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-[14.5px] text-[#0D211B] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#18332B]">
                    Kısa Ön Yazı
                  </label>
                  <textarea
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Deneyiminiz ve Yeşilay Teknoloji’ye katmak istedikleriniz hakkında kısa bilgi..."
                    className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-[14.5px] text-[#0D211B] focus:border-[#0E7A43] focus:outline-none focus:ring-2 focus:ring-[#0E7A43]/20"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-[13px] font-semibold text-red-700">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full border border-emerald-950/15 px-5 py-2.5 text-[14px] font-semibold text-[#384F47] hover:bg-[#F3F8F5] cursor-pointer"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#04241C] px-6 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0B4B36] cursor-pointer"
                  >
                    Başvuruyu Gönder
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
