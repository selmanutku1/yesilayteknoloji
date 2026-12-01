import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Hash, Phone, X } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { AboutSection } from './components/AboutSection';
import { AllProductsPage } from './components/AllProductsPage';
import { AllServicesPage } from './components/AllServicesPage';
import { CollaborationsPage } from './components/CollaborationsPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveMotionLayer } from './components/InteractiveMotionLayer';
import { Navbar } from './components/Navbar';
import { PageHeaderSilhouette } from './components/PageHeaderSilhouette';
import { PartnersSection } from './components/PartnersSection';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductsProjectsSection } from './components/ProductsProjectsSection';
import { SearchModal } from './components/SearchModal';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { OFFICES, PROJECTS, SERVICES } from './data/siteData';

type AppRoute =
  | { type: 'home' }
  | { type: 'about' }
  | { type: 'collaborations' }
  | { type: 'contact' }
  | { type: 'all-services' }
  | { type: 'all-products' }
  | { type: 'service'; slug: string }
  | { type: 'product'; slug: string };

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { type: 'home' };

  if (cleaned === 'hakkimizda') {
    return { type: 'about' };
  }

  if (cleaned === 'isbirliklerimiz') {
    return { type: 'collaborations' };
  }

  if (cleaned === 'iletisim') {
    return { type: 'contact' };
  }

  if (cleaned === 'hizmetler') {
    return { type: 'all-services' };
  }

  if (cleaned === 'urunler') {
    return { type: 'all-products' };
  }

  if (cleaned.startsWith('hizmetler/')) {
    const slug = cleaned.slice('hizmetler/'.length);
    if (SERVICES.some((s) => s.id === slug)) {
      return { type: 'service', slug };
    }
    return { type: 'all-services' };
  }

  if (cleaned.startsWith('urunler/')) {
    const slug = cleaned.slice('urunler/'.length);
    if (PROJECTS.some((p) => p.id === slug)) {
      return { type: 'product', slug };
    }
    return { type: 'all-products' };
  }

  return { type: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute(window.location.hash));
  const [activeSection, setActiveSection] = useState<string>('anasayfa');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [contactSubject, setContactSubject] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  // Sync fullscreen state with browser Fullscreen API events
  useEffect(() => {
    const getFullscreenElement = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      return document.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(getFullscreenElement()));
    };

    handleFullscreenChange();
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    const currentFs = document.fullscreenElement ?? doc.webkitFullscreenElement;

    try {
      if (!currentFs) {
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen();
        } else if (rootEl.webkitRequestFullscreen) {
          await rootEl.webkitRequestFullscreen();
        } else {
          showToast('Tarayıcınız tam ekran modunu desteklemiyor.');
          return;
        }
        showToast('Tam ekran moduna geçildi. Çıkmak için ESC tuşuna basabilirsiniz.');
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      }
    } catch {
      showToast(
        'Önizleme çerçevesi tam ekran modunu kısıtlıyor; uygulamayı yeni sekmede açarak tam ekran kullanabilirsiniz.'
      );
    }
  }, [showToast]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Listen to browser Back / Forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      if (next.type !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update browser document title based on active page
  useEffect(() => {
    if (route.type === 'about') {
      document.title = 'Hakkımızda — Yeşilay Teknoloji A.Ş.';
    } else if (route.type === 'collaborations') {
      document.title = 'İşbirliklerimiz — Yeşilay Teknoloji A.Ş.';
    } else if (route.type === 'contact') {
      document.title = 'İletişim — Yeşilay Teknoloji A.Ş.';
    } else if (route.type === 'all-services') {
      document.title = 'Tüm Hizmetlerimiz — Yeşilay Teknoloji A.Ş.';
    } else if (route.type === 'all-products') {
      document.title = 'Tüm Ürünlerimiz — Yeşilay Teknoloji A.Ş.';
    } else if (route.type === 'service') {
      const srv = SERVICES.find((s) => s.id === route.slug);
      document.title = srv
        ? `${srv.title} — Yeşilay Teknoloji A.Ş.`
        : 'Hizmetlerimiz — Yeşilay Teknoloji A.Ş.';
    } else if (route.type === 'product') {
      const prd = PROJECTS.find((p) => p.id === route.slug);
      document.title = prd
        ? `${prd.title} — Yeşilay Teknoloji A.Ş.`
        : 'Ürünlerimiz — Yeşilay Teknoloji A.Ş.';
    } else {
      document.title = 'Yeşilay Teknoloji A.Ş. — Teknoloji ile Daha Güçlü Bir Toplum';
    }
  }, [route]);

  // Keyboard shortcut Ctrl+K / Cmd+K for live site search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy only for sections residing on the Home page
  useEffect(() => {
    if (route.type !== 'home') return;

    const sectionIds = ['anasayfa', 'hizmetlerimiz', 'projeler', 'is-ortaklarimiz'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route.type]);

  const navigateToRoute = useCallback((next: AppRoute, hashPath: string) => {
    if (window.location.hash !== hashPath) {
      window.location.hash = hashPath;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback(
    (sectionId: string) => {
      if (route.type !== 'home') {
        window.location.hash = '#/';
        setRoute({ type: 'home' });
        setActiveSection(sectionId);
        setTimeout(() => {
          if (sectionId === 'anasayfa') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }
        }, 80);
        return;
      }

      if (sectionId === 'anasayfa') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('anasayfa');
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId);
      }
    },
    [route.type]
  );

  const openAboutPage = useCallback(() => {
    navigateToRoute({ type: 'about' }, '#/hakkimizda');
  }, [navigateToRoute]);

  const openCollaborationsPage = useCallback(() => {
    navigateToRoute({ type: 'collaborations' }, '#/isbirliklerimiz');
  }, [navigateToRoute]);

  const openContactPage = useCallback(() => {
    navigateToRoute({ type: 'contact' }, '#/iletisim');
  }, [navigateToRoute]);

  const openAllServicesPage = useCallback(() => {
    navigateToRoute({ type: 'all-services' }, '#/hizmetler');
  }, [navigateToRoute]);

  const openAllProductsPage = useCallback(() => {
    navigateToRoute({ type: 'all-products' }, '#/urunler');
  }, [navigateToRoute]);

  const openServicePage = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      navigateToRoute({ type: 'service', slug: serviceId }, `#/hizmetler/${serviceId}`);
    },
    [navigateToRoute]
  );

  const openProductPage = useCallback(
    (productId: string) => {
      navigateToRoute({ type: 'product', slug: productId }, `#/urunler/${productId}`);
    },
    [navigateToRoute]
  );

  const handleRequestInquiry = useCallback(
    (subjectTitle: string) => {
      setContactSubject(subjectTitle);
      openContactPage();
    },
    [openContactPage]
  );

  const activeServiceRecord =
    route.type === 'service'
      ? SERVICES.find((s) => s.id === route.slug) ?? SERVICES[0]
      : null;

  const activeProductRecord =
    route.type === 'product'
      ? PROJECTS.find((p) => p.id === route.slug) ?? PROJECTS[0]
      : null;

  const routeKey =
    route.type === 'service' || route.type === 'product'
      ? `${route.type}:${route.slug}`
      : route.type;

  return (
    <div className="min-h-screen bg-white text-[#0D211B]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[80] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <InteractiveMotionLayer />

      <Navbar
        activeSection={activeSection}
        activePageType={route.type}
        activeSlug={
          route.type === 'service' || route.type === 'product' ? route.slug : undefined
        }
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onNavigateHomeSection={navigateHomeSection}
        onOpenAboutPage={openAboutPage}
        onOpenCollaborationsPage={openCollaborationsPage}
        onOpenContactPage={openContactPage}
        onOpenAllServices={openAllServicesPage}
        onOpenAllProducts={openAllProductsPage}
        onOpenServicePage={openServicePage}
        onOpenProductPage={openProductPage}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main key={routeKey} className="animate-page-enter">
        {route.type === 'home' && (
          <>
            <HeroSection
              onExploreSolutions={openAllServicesPage}
              onExploreAbout={openAboutPage}
              onSelectPillar={openServicePage}
            />

            <AboutSection
              onContactClick={openContactPage}
              onOpenAboutPage={openAboutPage}
            />

            <ServicesSection
              selectedServiceId={selectedServiceId}
              onSelectService={setSelectedServiceId}
              onOpenServicePage={openServicePage}
              onRequestProposal={handleRequestInquiry}
            />

            <ProductsProjectsSection onOpenProductPage={openProductPage} />

            <PartnersSection onOpenCollaborations={openCollaborationsPage} />

            {/* Compact Home Closing Contact CTA Band leading to dedicated #/iletisim page */}
            <section className="bg-white py-12 sm:py-16 lg:py-24">
              <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
                <div className="relative overflow-hidden rounded-3xl bg-[#04241C] p-6 text-white sm:p-12">
                  <PageHeaderSilhouette variant="building" subtle />
                  <div className="relative z-10 flex flex-col items-center justify-between gap-6 text-center sm:gap-8 lg:flex-row lg:items-center lg:text-left">
                    <div className="max-w-2xl">
                      <p className="text-[11.5px] font-semibold tracking-[0.16em] text-[#22E575] sm:text-[12.5px]">
                        İLETİŞİM VE PROJE TALEBİ
                      </p>
                      <h2 className="mt-2.5 font-display text-[24px] font-extrabold leading-[1.16] text-white sm:text-[36px] [text-wrap:balance]">
                        Bir sonraki dijital projenizi birlikte planlayalım
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-emerald-100/80 sm:text-[15.5px]">
                        Dijital dönüşüm, sistem entegrasyonu veya kurumsal iş birliği talepleriniz için iletişim sayfamızdan form doldurabilir ya da ofislerimizle doğrudan bağlantı kurabilirsiniz.
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-emerald-100/85 lg:justify-start">
                        <a
                          href={`tel:${OFFICES[0].phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-[#22E575]"
                        >
                          <Phone className="h-4 w-4 text-[#22E575]" />
                          <span>
                            Telefon:{' '}
                            <strong className="font-bold text-[#22E575]">{OFFICES[0].phone}</strong>
                          </span>
                        </a>
                        <span className="inline-flex items-center gap-2 tabular-nums">
                          <Hash className="h-4 w-4 text-[#22E575]" />
                          <span>
                            Kısa Kod:{' '}
                            <strong className="font-bold text-[#22E575]">
                              {OFFICES[0].shortCode}
                            </strong>
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex w-full flex-wrap items-center justify-center gap-3 shrink-0 sm:w-auto lg:justify-start">
                      <button
                        type="button"
                        onClick={openContactPage}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22E575] px-7 py-3.5 text-[15px] font-bold text-[#04241C] shadow-[0_10px_28px_rgba(34,229,117,0.28)] transition-all duration-150 hover:bg-[#38EE86] whitespace-nowrap cursor-pointer sm:w-auto"
                      >
                        <span>İletişim Sayfasına Git</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {route.type === 'about' && (
          <AboutPage
            onOpenAllServices={openAllServicesPage}
            onOpenContact={openContactPage}
          />
        )}

        {route.type === 'collaborations' && (
          <CollaborationsPage
            onOpenContact={(subject) => {
              if (subject) {
                handleRequestInquiry(subject);
              } else {
                openContactPage();
              }
            }}
          />
        )}

        {route.type === 'contact' && (
          <ContactPage
            prefilledSubject={contactSubject}
            onNotify={showToast}
          />
        )}

        {route.type === 'all-services' && (
          <AllServicesPage
            onOpenService={openServicePage}
            onOpenProduct={openProductPage}
            onRequestProposal={handleRequestInquiry}
          />
        )}

        {route.type === 'all-products' && (
          <AllProductsPage
            onOpenProduct={openProductPage}
            onRequestDemo={handleRequestInquiry}
          />
        )}

        {route.type === 'service' && activeServiceRecord && (
          <ServiceDetailPage
            service={activeServiceRecord}
            onOpenAllServices={openAllServicesPage}
            onOpenService={openServicePage}
            onOpenProduct={openProductPage}
            onRequestProposal={handleRequestInquiry}
          />
        )}

        {route.type === 'product' && activeProductRecord && (
          <ProductDetailPage
            product={activeProductRecord}
            onOpenAllProducts={openAllProductsPage}
            onOpenProduct={openProductPage}
            onRequestDemo={handleRequestInquiry}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateHomeSection}
        onOpenAboutPage={openAboutPage}
        onOpenCollaborationsPage={openCollaborationsPage}
        onOpenContactPage={openContactPage}
        onOpenAllServices={openAllServicesPage}
        onSelectService={openServicePage}
        onNotify={showToast}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectService={openServicePage}
        onSelectProject={openProductPage}
      />

      {/* Quiet Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-4 z-[80] flex items-center gap-3 rounded-2xl border border-[#22E575]/35 bg-[#04241C] px-4 py-3.5 text-[13.5px] font-medium text-white shadow-[0_18px_40px_rgba(2,18,14,0.35)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md sm:text-[14px]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#22E575]" />
          <span className="leading-snug">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Bildirimi kapat"
            className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-emerald-100/70 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
