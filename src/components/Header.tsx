import { Menu, X } from 'lucide-react';
import { BitaLogo } from './BitaLogo';
import type { Language, TranslationContent } from '../data/translations';

interface HeaderProps {
  lang: Language;
  t: TranslationContent;
  activeSection: string;
  mobileMenuOpen: boolean;
  onChangeLang: (lang: Language) => void;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

const LANGUAGES: Language[] = ['fr', 'ar', 'en'];

export function Header({
  lang,
  t,
  activeSection,
  mobileMenuOpen,
  onChangeLang,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: HeaderProps) {
  const navItems = [
    { id: 'home', label: t.nav_home },
    { id: 'about', label: t.nav_about },
    { id: 'services', label: t.nav_services },
    { id: 'approach', label: t.nav_approach },
    { id: 'contact', label: t.nav_contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={onCloseMobileMenu}
          className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
          aria-label="BITA Agency Home"
        >
          <BitaLogo />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-on-surface font-semibold'
                    : 'text-outline hover:text-on-surface'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`block h-[1.5px] bg-primary transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center border border-outline-variant rounded-sm bg-surface-card p-0.5 shrink-0"
          >
            {LANGUAGES.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1 rounded-xs font-mono text-mono-sm uppercase whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                    active
                      ? 'bg-on-surface text-pure-white font-medium'
                      : 'text-outline hover:text-on-surface'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-md font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {t.nav_cta}
          </a>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.menu_close : t.menu_open}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-card border border-outline-variant text-on-surface hover:border-on-surface transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface-card px-5 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onCloseMobileMenu}
                  className={`py-2.5 px-2 rounded-sm font-label text-label-lg transition-colors duration-150 ${
                    isActive
                      ? 'text-primary font-semibold bg-primary-tint'
                      : 'text-on-surface hover:bg-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={onCloseMobileMenu}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg font-medium hover:bg-on-surface transition-colors duration-150"
            >
              {t.nav_cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
