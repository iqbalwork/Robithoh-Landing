import { FeatureItem } from '../types';

export const featureData: FeatureItem[] = [
  {
    id: 'quran-hub-mushaf',
    title: 'Quran Hub & Mushaf Kemenag RI (604 Halaman)',
    subtitle: 'Pencarian 6.236 Ayat, Favorit, Penanda Tilawah & Mushaf Offline',
    description: "Pusat tilawah Al-Qur'an terpadu dengan pencarian instan di 6.236 ayat, koleksi ayat favorit, penanda tilawah terakhir otomatis, serta tampilan lembaran Mushaf standar Kementerian Agama RI lengkap 604 halaman 30 juz yang 100% tersimpan luring.",
    badge: 'Quran Hub v2.3.2',
    iconName: 'BookOpen',
    cols: 'md:col-span-2',
    highlightText: '604 Halaman Mushaf Kemenag • Pencarian 6.236 Ayat • Favorit & Penanda'
  },
  {
    id: 'smart-tasbih-merah-putih',
    title: 'Smart Digital Tasbih Merah-Putih',
    subtitle: 'Untaian Butir Kurva Bezier Interaktif & Respon Haptik',
    description: 'Penghitung dzikir digital dengan visualisasi untaian butir tasbih merah-putih pada kurva Bezier yang dapat digeser interaktif disertai getaran haptik taktil, preset Dzikir Jahr 165x, Wirid Kemalaikatan (222x–777x), dan target kustom.',
    badge: 'Baru di v2.3.0',
    iconName: 'Sparkles',
    cols: 'md:col-span-1',
    highlightText: 'Kurva Bezier Interaktif • Preset Dzikir Jahr 165x • Haptic Feedback'
  },
  {
    id: 'timer-tawajjuh-129',
    title: 'Interactive Timer Tawajjuh 129 Detik',
    subtitle: 'Metronom Berirama, Pulsing Halo & Mode Floating Overlay',
    description: 'Pengatur waktu tawajjuh khidmat berdurasi 129 detik yang dilengkapi metronom berirama, animasi pulsing halo yang menenangkan, serta mode floating overlay agar tetap terlihat saat membaca panduan amaliyah.',
    badge: 'Baru di v2.3.0',
    iconName: 'Compass',
    cols: 'md:col-span-1',
    highlightText: 'Timer 129 Detik • Metronom & Pulsing Halo • Mode Floating Overlay'
  },
  {
    id: 'kalender-hijriyah-falak',
    title: 'Kalender Hijriyah & Falak + Jadwal Manaqib CMS',
    subtitle: 'Hisab Kemenag MABIMS, Ummul Qura, Urfi & Transisi Maghrib',
    description: 'Kalender Hijriyah presisi dengan pilihan metode hisab Kemenag MABIMS, Ummul Qura, dan Urfi, dukungan pergantian tanggal saat transisi Maghrib, serta sinkronisasi jadwal Manaqib langsung dari CMS ke kalender mobile.',
    badge: 'v2.2.0 – v2.3.0',
    iconName: 'LayoutGrid',
    cols: 'md:col-span-2',
    highlightText: 'Kemenag MABIMS • Transisi Maghrib • Sinkron Jadwal Manaqib CMS'
  },
  {
    id: 'optimasi-baterai-oem',
    title: 'Panduan Optimasi Baterai OEM & Akurasi Notifikasi',
    subtitle: 'Notifikasi Syuruq/Isyroq, Tarhim Subuh & Persistensi SQLite',
    description: 'Panduan langkah demi langkah optimasi baterai khusus perangkat Xiaomi, Oppo, Vivo, Infinix, dan lainnya dengan banner akurasi notifikasi sholat, pengingat Syuruq/Isyroq & Tarhim Subuh, serta persistensi tema gelap dan pra-adzan di SQLite lokal.',
    badge: 'Baru di v2.3.1',
    iconName: 'Cpu',
    cols: 'md:col-span-2',
    highlightText: 'Panduan Baterai OEM • Syuruq & Tarhim Subuh • Tema Gelap SQLite'
  },
  {
    id: 'smart-sync-hemat-kuota',
    title: 'Smart Sync Hemat Kuota & Menu Informasi Terpadu',
    subtitle: 'Optimasi Egress Supabase, Panduan Fitur & Layanan CS/Bisnis',
    description: 'Arsitektur sinkronisasi cerdas yang menghemat kuota internet dan egress data Supabase, dilengkapi menu Panduan Fitur di bagian Informasi serta pemisahan kanal Customer Service dan Kerjasama/Bisnis (+62 878-2288-2668).',
    badge: 'Update v2.3.2',
    iconName: 'Volume2',
    cols: 'md:col-span-1',
    highlightText: 'Smart Sync Hemat Kuota • Menu Panduan Fitur • CS & Bisnis Terpisah'
  },
  {
    id: 'ios-web-app-rds',
    title: 'Akses Web App iOS/Safari & Robithoh Design System',
    subtitle: 'Pengalaman Konsisten di Android & Browser Safari (iPhone/iPad)',
    description: 'Antarmuka modern berbasis Robithoh Design System (RDS) yang konsisten dan nyaman dipandang. Pengguna Apple iOS dapat langsung mengakses aplikasi melalui Safari di https://robithoh-app.vercel.app.',
    badge: 'Multiplatform',
    iconName: 'Compass',
    cols: 'md:col-span-1',
    highlightText: 'Robithoh Design System • Web App iOS/Safari • Tanpa Instalasi Rumit'
  },
  {
    id: 'offline-first',
    title: '100% Arsitektur Offline-First',
    subtitle: 'Didukung Database Lokal SQLDelight & SQLite',
    description: 'Seluruh teks doa amaliyah, wirid kemalaikatan, mushaf 114 surah 604 halaman, silsilah 1–38, dan kitab manqobah tersimpan luring langsung di memori perangkat. Tetap lancar diakses di ruang majlis zikir, pegunungan, maupun saat tanpa kuota internet.',
    badge: 'SQLDelight Engine',
    iconName: 'Database',
    cols: 'md:col-span-2',
    highlightText: 'Zero Cloud Lag • 100% Data Lokal • Instant Startup < 850ms'
  }
];
