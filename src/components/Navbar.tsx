import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { APP_VERSION } from '../data/releaseData';

interface NavbarProps {
  onOpenDownload: () => void;
  onOpenReleaseModal: () => void;
}

const navLinks = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Tampilan', href: '#tampilan' },
  { label: 'Tentang', href: '#tentang' }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenDownload, onOpenReleaseModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Hanya section yang melewati garis tengah layar yang dianggap aktif.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          setActiveHref((current) => (entry.isIntersecting ? href : current === href ? '' : current));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`enter-header fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b transition-colors duration-300 ${
        scrolled ? 'border-slate-200' : 'border-transparent'
      }`}
    >
      {showAnnouncement && (
        <div className="bg-gold-light text-on-surface">
          <div className="max-w-7xl mx-auto pl-4 pr-1 sm:px-6 lg:px-8 flex items-center justify-between text-sm">
            <p>
              Robithoh {APP_VERSION} sudah rilis.{' '}
              <button
                type="button"
                onClick={onOpenReleaseModal}
                className="min-h-11 px-1 font-bold text-primary underline underline-offset-4 hover:text-primary-container"
              >
                Lihat yang baru
              </button>
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              className="w-11 h-11 -mr-3 flex items-center justify-center text-slate-600 hover:text-on-surface transition-colors"
              aria-label="Tutup Pengumuman"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-h-11">
            <img src="./assets/icons/icon.png" alt="" width={36} height={36} className="w-9 h-9 object-contain rounded-xl" />
            <span className="font-extrabold text-xl tracking-tight text-primary">Robithoh</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Utama">
            {navLinks.map((link) => {
              const active = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'location' : undefined}
                  className={`relative min-h-11 inline-flex items-center text-sm font-semibold transition-colors hover:text-primary after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:bg-primary after:origin-left after:transition-transform after:duration-300 motion-reduce:after:transition-none ${
                    active ? 'text-primary after:scale-x-100' : 'text-text-muted after:scale-x-0'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenDownload}
              className="min-h-11 px-5 rounded-xl bg-primary hover:bg-primary-container text-white text-sm font-bold active:scale-[0.98] transition"
            >
              Unduh<span className="hidden sm:inline"> Aplikasi</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-11 h-11 -mr-2 flex items-center justify-center text-on-surface"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden mt-2 pt-2 border-t border-slate-200 flex flex-col" aria-label="Menu">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ '--i': i } as React.CSSProperties}
                className="enter min-h-12 flex items-center text-base font-semibold text-on-surface hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReleaseModal();
              }}
              style={{ '--i': navLinks.length } as React.CSSProperties}
              className="enter min-h-12 flex items-center text-left text-base font-semibold text-on-surface hover:text-primary transition-colors"
            >
              Catatan rilis
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
