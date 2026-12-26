import React, { useState } from 'react';
import { PhoneFrame } from './PhoneFrame';
import { PLAY_STORE_URL, WEB_APP_URL } from '../data/releaseData';

interface HeroSectionProps {
  onOpenQrModal: () => void;
}

const referenceBooks = [
  { title: 'Kitab Uquudul Jumaan', cover: './assets/images/kitab_uquudul_jumaan.webp' },
  { title: 'Buku ‘Amaliyah Ibadah', cover: './assets/images/buku_amaliyah_ibadah.webp' },
  { title: 'Buku ‘Amaliyah Mursyid', cover: './assets/images/buku_amaliyah_mursyid.webp' }
];

// Ketiga gambar sampul memakai mockup berlatar hitam yang sama; garis ini mengikuti tepi bukunya.
const BOOK_OUTLINE =
  'polygon(0.4% 2.9%, 91.6% 0.6%, 99.6% 2%, 98.6% 95.2%, 92.3% 99.1%, 90.6% 99.5%, 1.7% 94%)';

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

const headline = [
  { text: 'Aplikasi' },
  { text: 'Ibadah' },
  { text: '&' },
  { text: 'Amaliyah' },
  { text: 'TQN Modern', accent: true },
  { text: 'Multiplatform' }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQrModal }) => {
  const [activePreview, setActivePreview] = useState<'home' | 'sholat'>('home');
  const swapPreview = () => setActivePreview(activePreview === 'home' ? 'sholat' : 'home');
  const swapLabel =
    activePreview === 'home' ? 'Tampilkan layar Jadwal Sholat di depan' : 'Tampilkan layar Beranda di depan';

  return (
    <section className="w-full overflow-clip bg-surface-pure pt-36 pb-16 lg:pb-24" id="ikhtisar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.12]">
              {headline.map((word, i) => (
                <React.Fragment key={word.text}>
                  <span className={`enter inline-block ${word.accent ? 'text-primary' : ''}`} style={order(i)}>
                    {word.text}
                  </span>{' '}
                </React.Fragment>
              ))}
            </h1>

            <p className="enter mt-5 text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed" style={order(6)}>
              Dzikir, manaqib, mushaf, jadwal sholat, dan arah kiblat dalam satu aplikasi untuk ikhwan &amp; akhwat TQN PP Suryalaya Sirnarasa. Tanpa iklan, dan naskahnya tetap bisa dibuka tanpa internet.
            </p>

            <div className="enter mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3" style={order(8)}>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-14 px-7 rounded-xl bg-primary hover:bg-primary-container text-white font-bold active:scale-[0.98] transition"
              >
                Unduh di Google Play
              </a>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-14 px-6 rounded-xl border border-slate-300 hover:border-primary hover:text-primary text-on-surface font-bold active:scale-[0.98] transition"
              >
                Buka Web App di iPhone
              </a>
              <button
                type="button"
                onClick={onOpenQrModal}
                className="hidden sm:inline-flex items-center min-h-11 px-3 text-sm font-semibold text-text-muted hover:text-primary underline underline-offset-4 transition-colors"
              >
                Pindai QR dari HP
              </button>
            </div>

            <div className="mt-10 pt-7 border-t border-border-hairline">
              <h2 className="enter text-base font-bold text-on-surface" style={order(10)}>
                Naskah amaliyah merujuk pada 3 kitab
              </h2>
              <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-6">
                {referenceBooks.map((book, i) => (
                  <li
                    key={book.title}
                    className="enter-book flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left"
                    style={order(i)}
                  >
                    <span className="w-16 sm:w-20 shrink-0 drop-shadow-md">
                      <img
                        src={book.cover}
                        alt=""
                        width={281}
                        height={434}
                        className="block w-full h-auto"
                        style={{ clipPath: BOOK_OUTLINE }}
                      />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-on-surface leading-snug">{book.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] md:max-w-[420px] flex items-center justify-center py-6">
              <button
                type="button"
                onClick={swapPreview}
                aria-label={swapLabel}
                title={swapLabel}
                className={`enter-phone-back absolute -left-2 sm:-left-6 top-8 w-[200px] sm:w-[225px] rounded-[32px] shadow-xl shadow-slate-900/20 transition-transform duration-300 ${
                  activePreview === 'sholat' ? 'z-20 scale-105' : '-rotate-6 hover:rotate-0'
                }`}
              >
                <PhoneFrame src="./assets/screenshots/sholat.webp" alt="Tampilan Jadwal Sholat Robithoh" eager />
              </button>

              <button
                type="button"
                onClick={swapPreview}
                aria-label={swapLabel}
                title={swapLabel}
                className={`enter-phone-front relative w-[230px] sm:w-[255px] rounded-[32px] shadow-xl shadow-slate-900/25 transition-transform duration-300 ${
                  activePreview === 'home'
                    ? 'z-10 translate-x-8 sm:translate-x-12 translate-y-2'
                    : 'z-0 translate-x-4 sm:translate-x-6 translate-y-6'
                }`}
              >
                <PhoneFrame src="./assets/screenshots/v2.6.2/home.webp" alt="Tampilan Beranda Utama Robithoh" eager />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
