import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Maximize2, Menu, Minimize2, Search, X } from 'lucide-react';
import { NAV_ITEMS, PROJECTS, SERVICES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  activePageType:
    | 'home'
    | 'about'
    | 'collaborations'
    | 'contact'
    | 'all-services'
    | 'all-products'
    | 'service'
    | 'product';
  activeSlug?: string;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenAboutPage: () => void;
  onOpenCollaborationsPage: () => void;
  onOpenContactPage: () => void;
  onOpenAllServices: () => void;
  onOpenAllProducts: () => void;
  onOpenServicePage: (serviceId: string) => void;
  onOpenProductPage: (projectId: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  activePageType,
  activeSlug,
  isFullscreen,
  onToggleFullscreen,
  onNavigateHomeSection,
  onOpenAboutPage,
  onOpenCollaborationsPage,
  onOpenContactPage,
  onOpenAllServices,
  onOpenAllProducts,
  onOpenServicePage,
  onOpenProductPage,
  onOpenSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openDropdownWithIntent = () => {
    clearCloseTimer();
    setDropdownOpen(true);
  };

  const closeDropdownWithDelay = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 160);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    if (id === 'hakkimizda') {
      onOpenAboutPage();
      return;
    }
    if (id === 'isbirliklerimiz') {
      onOpenCollaborationsPage();
      return;
    }
    if (id === 'iletisim') {
      onOpenContactPage();
      return;
    }
    onNavigateHomeSection(id);
  };

  const handleAllServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onOpenAllServices();
  };

  const handleAllProductsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onOpenAllProducts();
  };

  const handleServicePick = (e: React.MouseEvent, serviceId: string) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onOpenServicePage(serviceId);
  };

  const handleProductPick = (e: React.MouseEvent, projectId: string) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onOpenProductPage(projectId);
  };

  const isServicesActive =
    activePageType === 'all-services' ||
    activePageType === 'all-products' ||
    activePageType === 'service' ||
    activePageType === 'product' ||
    (activePageType === 'home' &&
      (activeSection === 'hizmetlerimiz' || activeSection === 'projeler'));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#03241C]/96 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_8px_32px_rgba(2,18,14,0.32)]'
          : 'bg-[#03241C]/94 backdrop-blur-md border-b border-white/[0.06] py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-8 lg:px-10">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, 'anasayfa')}
          className="min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] rounded-md"
          aria-label="Yeşilay Teknoloji A.Ş. Anasayfa"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Clean single-line navigation links + Hizmetlerimiz Multi-Page Mega Dropdown */}
        <nav aria-label="Ana gezinme" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'hizmetlerimiz'
                ? isServicesActive
                : item.id === 'hakkimizda'
                  ? activePageType === 'about'
                  : item.id === 'isbirliklerimiz'
                    ? activePageType === 'collaborations'
                    : item.id === 'iletisim'
                      ? activePageType === 'contact'
                      : activePageType === 'home' && activeSection === item.id;

            if (item.id === 'hizmetlerimiz') {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdownWithIntent}
                  onMouseLeave={closeDropdownWithDelay}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={`relative inline-flex items-center gap-1.5 py-2 text-[14px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] rounded-sm ${
                      isActive || dropdownOpen
                        ? 'text-[#22E575]'
                        : 'text-white/90 hover:text-[#22E575]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#22E575]' : 'opacity-80'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#22E575] transition-transform duration-200 origin-left ${
                        isActive || dropdownOpen ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>

                  {/* Mega-Dropdown Panel */}
                  {dropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Hizmetlerimiz ve Ürünlerimiz"
                      onMouseEnter={openDropdownWithIntent}
                      onMouseLeave={closeDropdownWithDelay}
                      className="absolute left-1/2 top-full z-50 mt-3 w-[680px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/12 bg-[#04241C]/98 p-6 shadow-[0_28px_64px_rgba(2,14,10,0.62)] backdrop-blur-xl"
                    >
                      <div className="grid grid-cols-12 gap-6">
                        {/* Left Column: Hizmetlerimiz (Tüm Hizmetler + 9 Dedicated Service Pages) */}
                        <div className="col-span-7 border-r border-white/10 pr-5">
                          <div className="flex items-center justify-between pb-3 border-b border-white/10">
                            <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#22E575]">
                              HİZMETLERİMİZ
                            </span>
                            <a
                              href="#/hizmetler"
                              role="menuitem"
                              onClick={handleAllServicesClick}
                              className={`inline-flex items-center gap-1 text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                                activePageType === 'all-services'
                                  ? 'text-[#22E575]'
                                  : 'text-white/90 hover:text-[#22E575]'
                              }`}
                            >
                              <span>Tüm Hizmetler</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#22E575]" />
                            </a>
                          </div>

                          <ul className="mt-3 grid grid-cols-1 gap-0.5">
                            {SERVICES.map((service) => {
                              const isCurrent =
                                activePageType === 'service' && activeSlug === service.id;
                              return (
                                <li key={service.id}>
                                  <a
                                    href={`#/hizmetler/${service.id}`}
                                    role="menuitem"
                                    onClick={(e) => handleServicePick(e, service.id)}
                                    className={`group flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13.5px] font-medium transition-colors duration-150 ${
                                      isCurrent
                                        ? 'bg-[#22E575]/15 text-[#22E575]'
                                        : 'text-emerald-50/90 hover:bg-white/8 hover:text-[#22E575]'
                                    }`}
                                  >
                                    <span className="truncate">{service.title}</span>
                                    <ArrowUpRight
                                      className={`ml-2 h-3.5 w-3.5 shrink-0 text-[#22E575] transition-opacity duration-150 ${
                                        isCurrent
                                          ? 'opacity-100'
                                          : 'opacity-0 group-hover:opacity-100'
                                      }`}
                                    />
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Right Column: ÜRÜNLERİMİZ (Clickable heading -> AllProductsPage + 6 Dedicated Product Pages) */}
                        <div className="col-span-5 flex flex-col justify-between">
                          <div>
                            <div className="pb-3 border-b border-white/10">
                              <a
                                href="#/urunler"
                                role="menuitem"
                                onClick={handleAllProductsClick}
                                className={`group/prodhead flex items-center justify-between transition-colors ${
                                  activePageType === 'all-products'
                                    ? 'text-[#22E575]'
                                    : 'text-[#22E575] hover:text-white'
                                }`}
                              >
                                <span className="text-[11.5px] font-bold tracking-[0.14em]">
                                  ÜRÜNLERİMİZ
                                </span>
                                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-white/90 transition-colors group-hover/prodhead:text-[#22E575] whitespace-nowrap">
                                  <span>Tüm Ürünler</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 text-[#22E575]" />
                                </span>
                              </a>
                            </div>

                            <ul className="mt-3 space-y-1">
                              {PROJECTS.map((product) => {
                                const isCurrent =
                                  activePageType === 'product' && activeSlug === product.id;
                                return (
                                  <li key={product.id}>
                                    <a
                                      href={`#/urunler/${product.id}`}
                                      role="menuitem"
                                      onClick={(e) => handleProductPick(e, product.id)}
                                      className={`group flex w-full flex-col rounded-lg px-3 py-2 text-left transition-colors duration-150 ${
                                        isCurrent ? 'bg-[#22E575]/15' : 'hover:bg-white/8'
                                      }`}
                                    >
                                      <span
                                        className={`flex items-center justify-between gap-2 text-[13.5px] font-semibold ${
                                          isCurrent
                                            ? 'text-[#22E575]'
                                            : 'text-white group-hover:text-[#22E575]'
                                        }`}
                                      >
                                        <span className="truncate">{product.title}</span>
                                        <ArrowUpRight
                                          className={`h-3.5 w-3.5 shrink-0 text-[#22E575] transition-opacity duration-150 ${
                                            isCurrent
                                              ? 'opacity-100'
                                              : 'opacity-0 group-hover:opacity-100'
                                          }`}
                                        />
                                      </span>
                                      <span className="mt-0.5 truncate text-[11.5px] text-emerald-100/60">
                                        {product.category}
                                      </span>
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                            <a
                              href="https://www.yesilay.org.tr/medya/web-siteleri/"
                              target="_blank"
                              rel="noopener noreferrer"
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-center justify-between rounded-lg bg-white/[0.05] px-3 py-2 text-[13px] font-bold text-white transition-colors hover:bg-white/10 hover:text-[#22E575]"
                            >
                              <span>Yeşilay Web Siteleri</span>
                              <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#22E575] tabular-nums">
                                <span>15</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (item.external) {
                    setDropdownOpen(false);
                    setMobileMenuOpen(false);
                    return;
                  }
                  handleLinkClick(e, item.id);
                }}
                className={`relative py-2 text-[14px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] rounded-sm ${
                  isActive
                    ? 'text-[#22E575]'
                    : 'text-white/90 hover:text-[#22E575]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#22E575] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search, Fullscreen & Mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Site içi arama aç (Ctrl+K)"
            title="Site içi arama (Ctrl+K)"
            className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-sm transition-all duration-150 hover:border-[#22E575]/60 hover:bg-[#22E575]/15 hover:text-[#22E575] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran görüntüle'}
            aria-pressed={isFullscreen}
            title={isFullscreen ? 'Tam ekrandan çık (ESC)' : 'Tam ekran'}
            className={`hidden sm:flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] cursor-pointer ${
              isFullscreen
                ? 'border-[#22E575]/70 bg-[#22E575]/20 text-[#22E575]'
                : 'border-white/15 bg-white/10 text-white hover:border-[#22E575]/60 hover:bg-[#22E575]/15 hover:text-[#22E575]'
            }`}
          >
            {isFullscreen ? (
              <Minimize2 className="h-[18px] w-[18px]" />
            ) : (
              <Maximize2 className="h-[18px] w-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden transition-colors hover:border-[#22E575]/50 hover:text-[#22E575] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22E575] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[82dvh] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#04241C]/98 backdrop-blur-xl lg:hidden">
          <nav
            aria-label="Mobil gezinme"
            className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === 'hizmetlerimiz'
                  ? isServicesActive
                  : item.id === 'hakkimizda'
                    ? activePageType === 'about'
                    : item.id === 'isbirliklerimiz'
                      ? activePageType === 'collaborations'
                      : item.id === 'iletisim'
                        ? activePageType === 'contact'
                        : activePageType === 'home' && activeSection === item.id;

              if (item.id === 'hizmetlerimiz') {
                return (
                  <div key={item.id} className="rounded-lg">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-[15px] font-medium transition-colors cursor-pointer ${
                        isActive || mobileServicesOpen
                          ? 'bg-[#22E575]/15 text-[#22E575]'
                          : 'text-white/90 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-1 space-y-4 rounded-xl bg-white/[0.04] px-4 py-4">
                        <div>
                          <div className="text-[11px] font-bold tracking-[0.14em] text-[#22E575]">
                            HİZMETLERİMİZ
                          </div>
                          <div className="mt-2 flex flex-col gap-1">
                            <a
                              href="#/hizmetler"
                              onClick={handleAllServicesClick}
                              className="rounded-md px-2 py-1.5 text-left text-[14px] font-semibold text-white hover:text-[#22E575]"
                            >
                              Tüm Hizmetler
                            </a>
                            {SERVICES.map((service) => (
                              <a
                                key={service.id}
                                href={`#/hizmetler/${service.id}`}
                                onClick={(e) => handleServicePick(e, service.id)}
                                className="rounded-md px-2 py-1.5 text-left text-[13.5px] text-emerald-100/85 hover:bg-white/5 hover:text-[#22E575]"
                              >
                                {service.title}
                              </a>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-white/10 pt-3">
                          <a
                            href="#/urunler"
                            onClick={handleAllProductsClick}
                            className="flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-[#22E575] hover:text-white"
                          >
                            <span>ÜRÜNLERİMİZ</span>
                            <span className="text-[12px] font-semibold tracking-normal">
                              Tüm Ürünler →
                            </span>
                          </a>
                          <div className="mt-2 flex flex-col gap-1">
                            {PROJECTS.map((product) => (
                              <a
                                key={product.id}
                                href={`#/urunler/${product.id}`}
                                onClick={(e) => handleProductPick(e, product.id)}
                                className="rounded-md px-2 py-1.5 text-left text-[13.5px] font-medium text-emerald-50/90 hover:bg-white/5 hover:text-[#22E575]"
                              >
                                {product.title}
                              </a>
                            ))}
                            <a
                              href="https://www.yesilay.org.tr/medya/web-siteleri/"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setMobileMenuOpen(false)}
                              className="mt-1 rounded-md px-2 py-1.5 text-left text-[13.5px] font-bold text-[#22E575] hover:bg-white/5"
                            >
                              Yeşilay Web Siteleri (15) →
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (item.external) {
                      setMobileMenuOpen(false);
                      return;
                    }
                    handleLinkClick(e, item.id);
                  }}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#22E575]/15 text-[#22E575]'
                      : 'text-white/90 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
