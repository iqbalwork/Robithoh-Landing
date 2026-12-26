import React from 'react';
import { PhoneFrame } from './PhoneFrame';

interface Feature {
  title: string;
  description: string;
  points: { label: string; detail: string }[];
  screens: { src: string; alt: string }[];
}

const features: Feature[] = [
  {
    title: 'Amaliyah Suryalaya',
    description:
      'Dzikir Harian, Khotaman, Manaqib Syaikh Abdul Qodir Al-Jaelani, Tarhim, serta Tanbih Pangersa Abah Sepuh & Abah Anom.',
    points: [
      {
        label: 'Tasbih Merah-Putih',
        detail: 'Bergetar di setiap hitungan, dengan pilihan Dzikir Jahr 165x dan Wirid Kemalaikatan.'
      },
      {
        label: 'Timer Tawajjuh 129 detik',
        detail: 'Dilengkapi metronom, dan bisa tampil mengambang di atas layar lain.'
      }
    ],
    screens: [
      { src: './assets/screenshots/v2.6.2/dzikir.webp', alt: 'Layar Dzikir Harian' },
      { src: './assets/screenshots/v2.6.2/tasbih.webp', alt: 'Layar Tasbih Merah-Putih' }
    ]
  },
  {
    title: "Al-Qur'an & Mushaf Kemenag RI",
    description: "Baca Al-Qur'an per surah atau dalam tampilan mushaf standar Kementerian Agama RI, lengkap 30 juz.",
    points: [
      { label: '604 halaman', detail: 'Susunan halaman sama seperti mushaf cetak standar Kemenag.' },
      { label: 'Cari 6.236 ayat', detail: 'Cari ayat dan terjemah, atau langsung lompat ke surah dan juz.' },
      { label: 'Favorit & penanda', detail: 'Simpan ayat favorit dan lanjutkan dari bacaan terakhir.' }
    ],
    screens: [{ src: './assets/screenshots/v2.6.2/quran_tajwid.webp', alt: "Layar Al-Qur'an dengan tajwid berwarna" }]
  },
  {
    title: 'Jadwal Sholat, Kiblat & Kalender',
    description:
      "Waktu sholat dihitung dari lokasi Anda mengikuti hisab Kemenag RI. Kompas kiblat menunjukkan arah dan jarak ke Ka'bah.",
    points: [
      {
        label: 'Kalender Hijriyah',
        detail: 'Tanggal berganti saat Maghrib, dengan jadwal Manaqib langsung di dalam kalender.'
      },
      {
        label: 'Notifikasi adzan',
        detail: 'Ada panduan pengaturan baterai untuk Xiaomi, Oppo, Vivo, Infinix, dan merek lain supaya tidak tertunda.'
      }
    ],
    screens: [
      { src: './assets/screenshots/kiblat.webp', alt: 'Layar Penunjuk Arah Kiblat' },
      { src: './assets/screenshots/v2.6.2/kalender.webp', alt: 'Layar Kalender Hijriyah' }
    ]
  }
];

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

export const BentoFeatures: React.FC = () => {
  return (
    <section id="fitur" className="scroll-mt-16 sm:scroll-mt-8 py-20 sm:py-28 bg-surface-warm overflow-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          data-reveal="up"
          className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight leading-tight"
        >
          Dirancang Khusus untuk Kekhusyukan &amp; Kemudahan Ibadah
        </h2>

        <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-32">
          {features.map((feature, index) => {
            const phoneFirst = index % 2 === 1;
            return (
              <div key={feature.title} className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                <div className={phoneFirst ? 'md:order-2' : ''}>
                  <h3 data-reveal="up" className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                    {feature.title}
                  </h3>
                  <p data-reveal="up" style={order(1)} className="mt-3 text-base text-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                  <dl className="mt-8 divide-y divide-border-hairline border-y border-border-hairline">
                    {feature.points.map((point, i) => (
                      <div key={point.label} data-reveal="up" style={order(i + 2)} className="py-4">
                        <dt className="font-bold text-on-surface">{point.label}</dt>
                        <dd className="mt-1 text-sm text-text-muted leading-relaxed">{point.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className={`flex justify-center gap-4 sm:gap-6 ${phoneFirst ? 'md:order-1' : ''}`}>
                  {feature.screens.map((screen, i) => (
                    <div
                      key={screen.src}
                      data-reveal={phoneFirst ? 'left' : 'right'}
                      style={order(i * 2)}
                      className={feature.screens.length === 1 ? 'w-[230px] sm:w-[260px]' : 'w-[calc(50%-0.5rem)] max-w-[220px]'}
                    >
                      <div className={i === 0 ? 'drift' : 'drift-reverse'}>
                        <PhoneFrame src={screen.src} alt={screen.alt} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24 sm:mt-32 max-w-3xl">
          <h3 data-reveal="up" className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            Tetap terbuka tanpa internet
          </h3>
          <p data-reveal="up" style={order(1)} className="mt-3 text-lg text-on-surface leading-relaxed">
            Naskah amaliyah, mushaf, dan jadwal sholat tersimpan di HP, jadi tetap bisa dibuka di zawiyah terpencil, saat safar, atau di pesawat.
          </p>
          <p data-reveal="up" style={order(2)} className="mt-3 text-sm text-text-muted">
            Sinkronisasi jadwal Manaqib tetap memerlukan internet.
          </p>
        </div>
      </div>
    </section>
  );
};
