import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_PROFILE } from '../data/siteContent';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="mx-auto max-w-[920px] px-6 pt-8 pb-6 sm:px-10 sm:pt-11">
      <div className="flex items-center justify-between gap-6 border-b border-[var(--border-hairline)] pb-5">
        <a
          href="#top"
          className="text-[17px] font-medium tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--accent)]"
        >
          {SITE_PROFILE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-7 text-[15px]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--text-muted)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-[var(--text-muted)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-1 shrink-0">
          {/* Quiet borderless eclipse toggle — pure ink glyph, zero chrome */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light paper theme' : 'Switch to dark ink theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            <svg
              viewBox="0 0 20 20"
              width="17"
              height="17"
              aria-hidden="true"
              className="transition-transform duration-200"
              style={{ transform: theme === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              <circle
                cx="10"
                cy="10"
                r="7.25"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path d="M10 2.75 A7.25 7.25 0 0 1 10 17.25 Z" fill="currentColor" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] sm:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-b border-[var(--border-hairline)] py-3 sm:hidden"
        >
          <div className="flex flex-col">
            {[
              ...NAV_LINKS,
              { label: 'Leadership', href: '#leadership' },
              { label: 'Beyond', href: '#beyond' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-[16px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
