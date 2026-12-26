import React from 'react';
import { PhoneFrame } from './PhoneFrame';
import { APP_VERSION, PLAY_STORE_URL, WEB_APP_URL } from '../data/releaseData';

interface FooterProps {
  onOpenReleaseModal: () => void;
}

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;
const footerLinkClass = 'min-h-11 inline-flex items-center hover:text-primary transition-colors';

export const Footer: React.FC<FooterProps> = ({ onOpenReleaseModal }) => {
  return (
    <>
      <section className="w-full py-16 sm:py-24 bg-surface-pure overflow-clip" id="unduh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-reveal="grow"
            className="rounded-3xl bg-primary text-white overflow-clip px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-7 lg:pb-16">
              <h2 data-reveal="up" style={order(2)} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                Unduh Aplikasi Robithoh Sekarang di Google Play
              </h2>
              <p data-reveal="up" style={order(3)} className="mt-4 text-white/90 text-base leading-relaxed max-w-xl">
                Jadikan HP Anda pendamping ibadah yang penuh berkah. Gratis dan tanpa iklan.
              </p>
              <div data-reveal="up" style={order(4)} className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-14 px-7 rounded-xl bg-white hover:bg-gold-light text-primary font-bold active:scale-[0.98] transition"
                >
                  Unduh di Google Play
                </a>
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-14 px-6 rounded-xl border border-white/50 hover:bg-white/10 text-white font-bold active:scale-[0.98] transition"
                >
                  Buka Web App di iPhone
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center h-72 sm:h-80 lg:h-[420px] overflow-clip">
              <div className="drift w-60 sm:w-64 pt-10">
                <PhoneFrame src="./assets/screenshots/v2.6.2/home.webp" alt="Layar Beranda Robithoh" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full bg-surface-warm border-t border-border-hairline text-text-muted text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="max-w-md">
              <p className="font-extrabold text-lg text-on-surface">Robithoh</p>
              <p className="mt-2 leading-relaxed">
                Pendamping ibadah harian untuk ikhwan &amp; akhwat TQN Pondok Pesantren Suryalaya Sirnarasa. Untuk Android 7.0 ke atas, atau lewat Safari di iPhone dan iPad.
              </p>
              <p className="mt-2">Bandung / Tasikmalaya, Jawa Barat</p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 font-medium text-slate-700">
              <li>
                <a href="https://wa.me/6287822882668" target="_blank" rel="noreferrer" className={footerLinkClass}>
                  WhatsApp +62 878-2288-2668
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenReleaseModal} className={footerLinkClass}>
                  Catatan rilis {APP_VERSION}
                </button>
              </li>
              <li>
                <a href="mailto:work.iqbalfauzi@gmail.com" className={footerLinkClass}>
                  work.iqbalfauzi@gmail.com
                </a>
              </li>
              <li>
                <a href="./privacy.html" className={footerLinkClass}>
                  Kebijakan Privasi
                </a>
              </li>
            </ul>
          </div>

          <p className="mt-10 pt-6 border-t border-slate-200">
            © {new Date().getFullYear()} Robithoh. Dikembangkan secara independen dengan penuh khidmah untuk umat oleh Iqbal Fauzi.
          </p>
        </div>
      </footer>
    </>
  );
};
