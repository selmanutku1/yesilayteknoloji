import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Briefcase, FolderKanban, Globe, Layers, Search, X } from 'lucide-react';
import { CAREERS, PROJECTS, SERVICES, YESILAY_WEBSITES } from '../data/siteData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
  onSelectProject: (projectId: string) => void;
}

interface SearchResultItem {
  id: string;
  type: 'Hizmet' | 'Ürün' | 'Web Sitesi' | 'Kariyer';
  title: string;
  subtitle: string;
  externalUrl?: string;
  action: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectService,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const allItems = useMemo<SearchResultItem[]>(() => {
    const serviceItems: SearchResultItem[] = SERVICES.map((s) => ({
      id: `srv-${s.id}`,
      type: 'Hizmet',
      title: s.title,
      subtitle: s.tagline,
      action: () => {
        onClose();
        onSelectService(s.id);
      },
    }));

    const projectItems: SearchResultItem[] = PROJECTS.map((p) => ({
      id: `prj-${p.id}`,
      type: 'Ürün',
      title: p.title,
      subtitle: `${p.category} · ${p.metricDetail}`,
      action: () => {
        onClose();
        onSelectProject(p.id);
      },
    }));

    const websiteItems: SearchResultItem[] = YESILAY_WEBSITES.map((w) => ({
      id: `web-${w.id}`,
      type: 'Web Sitesi',
      title: w.name,
      subtitle: `${w.domain} · ${w.category}`,
      externalUrl: w.url,
      action: () => {
        onClose();
        window.location.href = w.url;
      },
    }));

    const careerItems: SearchResultItem[] = CAREERS.map((c) => ({
      id: `car-${c.id}`,
      type: 'Kariyer',
      title: c.title,
      subtitle: `${c.department} · ${c.workModel} · ${c.level}`,
      externalUrl: 'https://kariyer.yesilay.org.tr/',
      action: () => {
        onClose();
      },
    }));

    return [...serviceItems, ...projectItems, ...websiteItems, ...careerItems];
  }, [onClose, onSelectService, onSelectProject]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('tr-TR');
    if (!normalized) return allItems.slice(0, 7);
    return allItems.filter(
      (item) =>
        item.title.toLocaleLowerCase('tr-TR').includes(normalized) ||
        item.subtitle.toLocaleLowerCase('tr-TR').includes(normalized) ||
        item.type.toLocaleLowerCase('tr-TR').includes(normalized)
    );
  }, [query, allItems]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[#031A14]/75 px-3 pt-14 pb-6 backdrop-blur-sm sm:px-4 sm:pt-20 sm:pb-10"
      role="dialog"
      aria-modal="true"
      aria-label="Site içi arama"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-emerald-950/15 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-emerald-950/10 px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          <Search className="h-5 w-5 text-[#0F7B45] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hizmet, proje veya ürün ara..."
            className="w-full bg-transparent text-[16px] text-[#0D211B] placeholder:text-[#5B7068] sm:text-[15px] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Aramayı kapat"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#4B6159] transition-colors hover:bg-emerald-950/5 hover:text-[#04241C] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto p-2 sm:max-h-[420px] sm:p-3">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[15px] font-medium text-[#0D211B]">
                &ldquo;{query}&rdquo; için sonuç bulunamadı.
              </p>
              <p className="mt-1 text-[13px] text-[#5B7068]">
                Dijital Dönüşüm, YEDAM, Bırakabilirsin, DevSecOps gibi terimleri deneyebilirsiniz.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-emerald-950/6">
              {filteredItems.map((item) => {
                const rowContent = (
                  <>
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EBF7F0] text-[#0E7A43]">
                        {item.type === 'Hizmet' && <Layers className="h-4 w-4" />}
                        {item.type === 'Ürün' && <FolderKanban className="h-4 w-4" />}
                        {item.type === 'Web Sitesi' && <Globe className="h-4 w-4" />}
                        {item.type === 'Kariyer' && <Briefcase className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12px] font-medium text-[#0E7A43]">
                          {item.type}
                        </div>
                        <div className="truncate font-display text-[15px] font-semibold text-[#0D211B] group-hover:text-[#083A2C]">
                          {item.title}
                        </div>
                        <div className="truncate text-[13px] text-[#51665E]">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#5B7068] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#0E7A43]" />
                  </>
                );

                return (
                  <li key={item.id}>
                    {item.externalUrl ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-[#F3F9F5]"
                      >
                        {rowContent}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={item.action}
                        className="group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-[#F3F9F5] cursor-pointer"
                      >
                        {rowContent}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-emerald-950/8 bg-[#F8FBF9] px-4 py-2.5 text-[12px] text-[#5B7068] sm:px-5">
          <span>Hızlı erişim için sonuçlardan birini seçin</span>
          <span className="hidden sm:inline">ESC ile kapat</span>
        </div>
      </div>
    </div>
  );
};
