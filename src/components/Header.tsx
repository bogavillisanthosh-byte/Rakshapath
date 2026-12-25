import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId =
  | 'home'
  | 'services'
  | 'eligibility'
  | 'btech'
  | 'retirement'
  | 'selection'
  | 'contact';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'btech', label: 'B.Tech Guide' },
  { id: 'retirement', label: 'Retirement' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD3] bg-[#F8F6F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
        >
          RakshaPath
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1] ${
                  isActive ? 'text-[#1B3B2B]' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1B3B2B] transition-transform duration-150 ${
                    isActive ? 'origin-left scale-x-100' : 'origin-left scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('eligibility')}
            className="hidden rounded-md bg-[#1B3B2B] px-4 py-2 text-sm font-medium text-[#F8F6F1] transition-colors duration-150 hover:bg-[#142D20] whitespace-nowrap shrink-0 md:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
          >
            Check Eligibility
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2DDD3] text-[#1C1917] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E2DDD3] bg-[#F8F6F1] px-6 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSelect(link.id)}
                  className={`flex min-h-[44px] items-center border-b border-[#EFECE4] text-left text-sm font-medium ${
                    isActive ? 'text-[#1B3B2B]' : 'text-[#1C1917]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('eligibility')}
              className="mt-3 min-h-[44px] w-full rounded-md bg-[#1B3B2B] px-4 py-2.5 text-sm font-medium text-[#F8F6F1]"
            >
              Check Eligibility
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
