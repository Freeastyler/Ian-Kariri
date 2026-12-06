import React, { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-3 right-3 sm:left-4 sm:right-4 z-50">
      <nav
        aria-label="Primary Navigation"
        className={`max-w-7xl mx-auto transition-all duration-300 rounded-2xl sm:rounded-3xl border backdrop-blur-xl ${
          isDark
            ? scrolled
              ? 'bg-slate-950/85 border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
              : 'bg-slate-950/70 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
            : scrolled
              ? 'bg-white/95 border-slate-200/90 shadow-[0_12px_36px_rgba(15,23,42,0.1)]'
              : 'bg-white/85 border-slate-200/70 shadow-[0_8px_32px_rgba(15,23,42,0.06)]'
        }`}
      >
        <div className="px-5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Clean Wordmark */}
          <a
            href="#"
            className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg"
          >
            <span className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white transition-colors">
              KARIRI <span className="text-brand-primary">IAN</span>
            </span>
          </a>

          {/* Zone 2: Desktop Navigation Links with Center-Out Underline */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative group py-2 text-[11px] font-display font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 h-[2px] rounded-full bg-brand-primary transition-all duration-300 ${
                      isActive
                        ? 'left-0 w-full'
                        : 'left-1/2 -translate-x-1/2 w-0 group-hover:w-full group-hover:left-0 group-hover:translate-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Zone 3: Theme Switcher & Single Primary Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2.5 rounded-full border transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary bg-slate-100 hover:bg-slate-200 text-amber-600 border-slate-200 dark:bg-slate-900/90 dark:hover:bg-slate-800 dark:text-amber-300 dark:border-white/10"
            >
              <div className="relative w-4 h-4 flex items-center justify-center">
                <Sun
                  size={16}
                  className={`absolute transition-all duration-300 ${
                    isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
                  }`}
                />
                <Moon
                  size={16}
                  className={`absolute transition-all duration-300 ${
                    isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
                  }`}
                />
              </div>
            </button>

            <div className="w-px h-5 bg-slate-200 dark:bg-slate-800 mx-0.5" aria-hidden="true" />

            <a
              href="#contact"
              className="group relative overflow-hidden px-5 py-2.5 rounded-2xl font-display font-bold text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 bg-emerald-600 dark:bg-brand-primary text-white dark:text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <span className="relative z-10">Hire Kariri</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-300 dark:to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border transition-colors bg-slate-100 text-amber-600 border-slate-200 dark:bg-slate-900 dark:text-amber-300 dark:border-white/10"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 transition-colors"
            >
              <div className="relative w-5 h-5">
                <Menu
                  size={20}
                  className={`absolute inset-0 transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                  }`}
                />
                <X
                  size={20}
                  className={`absolute inset-0 transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Animated Mobile Dropdown Card (CareerPath-style) */}
        <div
          className={`lg:hidden absolute top-[112%] left-0 right-0 overflow-hidden transition-all duration-300 ease-out rounded-2xl border backdrop-blur-xl ${
            mobileMenuOpen
              ? 'max-h-[420px] opacity-100 translate-y-0 pointer-events-auto'
              : 'max-h-0 opacity-0 -translate-y-2 pointer-events-none'
          } ${
            isDark
              ? 'bg-slate-950/95 border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.5)]'
              : 'bg-white/95 border-slate-200 shadow-[0_16px_40px_rgba(15,23,42,0.12)]'
          }`}
        >
          <div className="p-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl text-xs font-display font-bold uppercase tracking-[0.14em] text-slate-700 hover:text-emerald-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:text-brand-primary dark:hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-white/10">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-3 px-4 rounded-xl text-xs font-display font-bold uppercase tracking-[0.14em] bg-emerald-600 dark:bg-brand-primary text-white dark:text-slate-950 hover:opacity-95 transition-opacity"
              >
                Hire Kariri
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
