import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Modal } from './Modal';
import { PhoneFrame } from './PhoneFrame';
import { PLAY_STORE_URL } from '../data/releaseData';

interface ShowcaseScreen {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  features: string[];
}

const showcaseScreens: ShowcaseScreen[] = [
  {
    id: 'home',
    title: 'Beranda & Hitung Sholat',
    subtitle: 'Semua amaliyah dari satu layar',
    description: 'Hitung mundur ke waktu sholat berikutnya, kutipan harian, dan pintasan ke menu amaliyah.',
    imageSrc: './assets/screenshots/v2.6.2/home.webp',
    features: [
      'Hitung mundur sholat sesuai kota Anda',
      '12 menu amaliyah',
      'Kutipan Tanbih & mutiara hikmah'
    ]
  },
  {
    id: 'sholat',
    title: 'Jadwal Sholat & Pengingat',
    subtitle: 'Termasuk Syuruq/Isyroq & Tarhim Subuh',
    description: 'Jadwal imsak, sholat fardhu, Syuruq/Isyroq, dan dhuha, lengkap dengan pengingatnya.',
    imageSrc: './assets/screenshots/sholat.webp',
    features: [
      'Hisab Kemenag RI dengan koreksi ihtiyat',
      'Notifikasi Syuruq/Isyroq & Tarhim Subuh',
      'Pengingat sebelum adzan'
    ]
  },
  {
    id: 'quran',
    title: 'Al-Qur\'an & Mushaf',
    subtitle: 'Per surah atau per halaman mushaf',
    description: 'Cari ayat, simpan favorit, dan lanjutkan dari bacaan terakhir.',
    imageSrc: './assets/screenshots/v2.6.2/quran_tajwid.webp',
    features: [
      'Navigasi 114 surah & 30 juz',
      'Tajwid berwarna per ayat',
      'Pencarian ayat & terjemah',
      'Penanda bacaan terakhir'
    ]
  },
  {
    id: 'tasbih',
    title: 'Tasbih Merah-Putih',
    subtitle: 'Tasbih digital dengan getaran',
    description: 'Geser atau ketuk untuk menghitung, dan HP akan bergetar.',
    imageSrc: './assets/screenshots/v2.6.2/tasbih.webp',
    features: [
      'Pilihan Dzikir Jahr 165x & Wirid Kemalaikatan',
      'Target hitungan bisa diatur sendiri',
      'Penanda saat satu putaran selesai'
    ]
  },
  {
    id: 'dzikir',
    title: 'Dzikir Harian TQN',
    subtitle: 'Amaliyah dzikir & khotaman',
    description: 'Panduan bacaan tasbih, lafadz tahlil, shalawat bani hasyim, dan urutan khotaman lengkap dengan transliterasi serta terjemah.',
    imageSrc: './assets/screenshots/v2.6.2/dzikir.webp',
    features: [
      'Dzikir Jahr 165x & Dzikir Khofi',
      'Khotaman & Tawassul Silsilah',
      'Transliterasi Latin & terjemah'
    ]
  },
  {
    id: 'kiblat',
    title: 'Penunjuk Arah Kiblat',
    subtitle: 'Arah dan jarak ke Ka\'bah',
    description: 'Kompas yang mengikuti arah HP Anda dan menunjukkan derajat ke Ka\'bah.',
    imageSrc: './assets/screenshots/kiblat.webp',
    features: [
      'Jarak ke Ka\'bah dalam kilometer',
      'Status akurasi sensor',
      'Petunjuk kalibrasi kompas'
    ]
  },
  {
    id: 'pengaturan',
    title: 'Pengaturan',
    subtitle: 'Sesuaikan dengan kebutuhan Anda',
    description: 'Atur tema gelap, buka panduan fitur, dan hubungi tim Robithoh.',
    imageSrc: './assets/screenshots/v2.6.2/pengaturan.webp',
    features: [
      'Cek pembaruan aplikasi',
      'Tema gelap',
      'Panduan fitur & kontak bantuan'
    ]
  },
  {
    id: 'tawajjuh',
    title: 'Timer Tawajjuh 129 Detik',
    subtitle: 'Dengan irama metronom',
    description: 'Pengatur waktu tawajjuh 129 detik yang bisa tampil mengambang di atas layar lain.',
    imageSrc: './assets/screenshots/v2.6.2/tawajjuh.webp',
    features: [
      'Durasi 129 detik',
      'Metronom dengan suara & gerak visual',
      'Bisa mengambang di atas aplikasi lain'
    ]
  },
  {
    id: 'kalender-hijriyah',
    title: 'Kalender Hijriyah',
    subtitle: 'Dengan jadwal Manaqib & pengingat amaliyah',
    description: 'Tanggal berganti saat Maghrib, dan jadwal Manaqib tampil di kalender.',
    imageSrc: './assets/screenshots/v2.6.2/kalender.webp',
    features: [
      'Metode Kemenag MABIMS, Ummul Qura, atau Urfi',
      'Jadwal Manaqib',
      'Hari besar Islam & amaliyah bulanan'
    ]
  },
  {
    id: 'optimasi-baterai',
    title: 'Panduan Pengaturan Baterai',
    subtitle: 'Agar notifikasi sholat tidak tertunda',
    description: 'Langkah demi langkah supaya HP tidak menunda notifikasi sholat, Syuruq, dan Tarhim Subuh.',
    imageSrc: './assets/screenshots/optimasi_baterai.webp',
    features: [
      'Panduan untuk Xiaomi, Oppo, Vivo, Infinix, dan lainnya',
      'Peringatan di layar jadwal sholat bila notifikasi berisiko tertunda'
    ]
  },
  {
    id: 'syair-suci',
    title: '14 Syair Suci',
    subtitle: 'Unduh sekali, putar tanpa internet',
    description: 'Syair dalam adaptasi lagu yang bisa diunduh lalu diputar secara offline.',
    imageSrc: './assets/screenshots/v2.6.2/syair_suci.webp',
    features: [
      '14 syair',
      'Unduhan per judul dengan info ukuran',
      'Pemutar dengan penggeser durasi'
    ]
  },
  {
    id: 'mode-baca',
    title: 'Mode Baca Gelap',
    subtitle: 'Ukuran teks & warna latar bisa diatur',
    description: 'Atur ukuran huruf dan pilih latar Putih, Sepia, Khaki, atau Gelap saat membaca.',
    imageSrc: './assets/screenshots/v2.6.2/dzikir_gelap.webp',
    features: [
      'Empat warna latar bacaan',
      'Ukuran huruf bisa diperbesar',
      'Teks Arab, Latin, dan terjemah'
    ]
  },
  {
    id: 'doa',
    title: 'Doa & Munajat',
    subtitle: 'Doa harian, wirid, dan munajat TQN',
    description: 'Daftar doa dengan pencarian, dari uluk salam sampai doa setelah sholat.',
    imageSrc: './assets/screenshots/v2.6.2/doa.webp',
    features: [
      '32 doa',
      'Pencarian judul doa',
      'Judul Arab di setiap doa'
    ]
  }
];

const stepButtonClass =
  'min-h-11 px-4 rounded-xl border border-slate-300 text-sm font-semibold text-on-surface hover:border-primary hover:text-primary transition-colors disabled:opacity-40 disabled:pointer-events-none';

export const AppScreenshotsGallery: React.FC = () => {
  const [selectedScreen, setSelectedScreen] = useState<ShowcaseScreen | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const stripRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const update = () =>
      setEdges({
        start: strip.scrollLeft < 8,
        end: strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 8
      });
    update();
    strip.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      strip.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const strip = stripRef.current;
    if (!strip) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollBy({ left: direction * strip.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section className="scroll-mt-16 sm:scroll-mt-8 w-full py-20 sm:py-28 bg-surface-pure overflow-clip" id="tampilan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 data-reveal="up" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight">
            Lihat Tampilan Robithoh
          </h2>
          <p data-reveal="up" style={{ '--i': 1 } as React.CSSProperties} className="mt-3 text-base sm:text-lg text-text-muted">
            Geser, lalu pilih salah satu layar untuk melihat rinciannya.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button type="button" onClick={() => step(-1)} disabled={edges.start} className={stepButtonClass}>
            Sebelumnya
          </button>
          <button type="button" onClick={() => step(1)} disabled={edges.end} className={stepButtonClass}>
            Berikutnya
          </button>
        </div>
      </div>

      <ul
        ref={stripRef}
        className="screen-strip mt-10 flex gap-5 sm:gap-7 overflow-x-auto snap-x pb-6 pt-2"
      >
        {showcaseScreens.map((screen, i) => (
          <li
            key={screen.id}
            data-reveal="right"
            style={{ '--i': i < 6 ? i : 0 } as React.CSSProperties}
            className="snap-start shrink-0 w-[200px] sm:w-[230px]"
          >
            <button
              type="button"
              onClick={() => setSelectedScreen(screen)}
              aria-haspopup="dialog"
              className="group block w-full text-left rounded-[32px]"
            >
              <PhoneFrame
                src={screen.imageSrc}
                alt=""
                className="transition-transform duration-300 group-hover:-translate-y-1.5 group-active:scale-[0.98]"
              />
              <span className="block mt-4 px-2 font-bold text-on-surface group-hover:text-primary transition-colors">
                {screen.title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {selectedScreen && (
        <Modal
          isOpen
          onClose={() => setSelectedScreen(null)}
          labelledBy="screen-modal-title"
          panelClassName="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => setSelectedScreen(null)}
            className="absolute top-4 right-4 p-3 rounded-xl bg-surface-warm hover:bg-slate-200 text-slate-600 hover:text-on-surface transition-colors z-20"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <PhoneFrame
                src={selectedScreen.imageSrc}
                alt={`Layar ${selectedScreen.title}`}
                className="w-[200px] sm:w-[220px]"
                eager
              />
            </div>

            <div className="sm:col-span-7">
              <h3 id="screen-modal-title" className="text-2xl font-extrabold text-on-surface sm:pr-10">
                {selectedScreen.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-text-muted">{selectedScreen.subtitle}</p>
              <p className="mt-4 text-sm text-on-surface leading-relaxed">{selectedScreen.description}</p>
              <ul className="mt-4 space-y-1.5 pl-5 list-disc marker:text-primary text-sm text-on-surface">
                {selectedScreen.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center min-h-11 bg-primary hover:bg-primary-container text-white text-sm font-bold px-5 rounded-xl transition-colors"
              >
                Unduh di Google Play
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
