export interface Release {
  version: string;
  changes: string[];
}

// Urutan terbaru dulu. Versi di seluruh halaman mengikuti entri pertama.
export const releases: Release[] = [
  {
    version: 'v2.6.2',
    changes: [
      'Menu baru 14 Syair Suci: unduh per judul, lalu putar tanpa internet.',
      'Tombol Jadwal Sholat dan Kiblat, lengkap dengan derajatnya, langsung di kartu sholat Beranda.',
      'Perbaikan isi bacaan amaliyah mengikuti naskah Amaliah Mursyid terbaru.',
      'Perbaikan penulisan alif dan harakat di mode tajwid Al-Qur\'an.',
      'Tombol "Ke Atas" tidak lagi tertutup tombol tasbih atau pemutar audio, dan tampilan lebih rapi di mode gelap serta ukuran huruf besar.'
    ]
  },
  {
    version: 'v2.5.0',
    changes: [
      'Font Arab baru LPMQ Isep Misbah, dengan teks amaliyah Arab dan Latin yang lebih tegas.',
      'Penanda kalender dan pengingat otomatis Sholat Syukri Lailatul Qodar, tanggal 20 sampai akhir bulan Hijriah.',
      '4 bacaan baru sesuai naskah terbaru.',
      'Jadwal sholat mengikuti Kemenag RI (ihtiyati +2 menit), dengan lokasi hingga tingkat kecamatan.',
      'Perbaikan notifikasi Tarhim 10 menit sebelum Subuh, kontras mode gelap, ukuran tombol, dan kerapian tampilan bacaan.'
    ]
  },
  {
    version: 'v2.3.2',
    changes: [
      'Sinkronisasi lebih hemat kuota.',
      'Menu Customer Service dan Kerjasama/Bisnis dipisah, ditambah menu Panduan Fitur.'
    ]
  },
  {
    version: 'v2.3.1',
    changes: [
      'Panduan pengaturan baterai untuk Xiaomi, Oppo, Vivo, Infinix, dan merek lain agar notifikasi sholat tidak tertunda.',
      'Pilihan tema gelap dan pengingat sebelum adzan tetap tersimpan setelah aplikasi ditutup.'
    ]
  },
  {
    version: 'v2.3.0',
    changes: [
      'Tasbih digital merah-putih dengan getaran.',
      'Timer Tawajjuh 129 detik dengan metronom, bisa tampil mengambang di atas layar lain.',
      'Jadwal Manaqib masuk ke kalender aplikasi.'
    ]
  },
  {
    version: 'v2.1.0 – v2.2.0',
    changes: [
      'Kalender Hijriyah dengan pilihan metode hisab MABIMS, Ummul Qura, dan Urfi.',
      'Notifikasi Syuruq/Isyroq dan Tarhim Subuh.',
      'Pencarian 6.236 ayat, ayat favorit, dan Mushaf 604 halaman.',
      'Akses lewat Web App untuk iPhone dan iPad.'
    ]
  }
];

export const latestRelease = releases[0];
export const APP_VERSION = latestRelease.version;

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.iqbalwork.robithoh';
export const WEB_APP_URL = 'https://robithoh-app.vercel.app';
