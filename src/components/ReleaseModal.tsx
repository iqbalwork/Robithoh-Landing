import React, { useState } from 'react';
import { X, Sparkles, Smartphone, Check, Share2, ExternalLink, Calendar, Clock, BookOpen, BatteryCharging, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReleaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.iqbalwork.robithoh';

export const ReleaseModal: React.FC<ReleaseModalProps> = ({ isOpen, onClose }) => {
  const [copiedShare, setCopiedShare] = useState(false);

  if (!isOpen) return null;

  const handleConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#CE1126', '#D4AF37', '#10B981', '#FFFFFF']
    });
  };

  const shareText = `📢 UPDATE RESMI: ROBITHOH APP v2.3.2 SUDAH RILIS! 🎉

Alhamdulillah, pembaruan versi v2.3.2 (rangkaian rilis v2.1.0 – v2.3.2) untuk aplikasi amaliyah dan ibadah Robithoh telah hadir di Google Play Store & Web App iOS/Safari!

✨ Sorotan Fitur Utama v2.1.0 – v2.3.2:
📿 Smart Digital Tasbih Merah-Putih (kurva Bezier interaktif & respon haptik).
⏱️ Interactive Timer Tawajjuh 129 Detik (metronom, pulsing halo, & mode floating overlay).
🗓️ Kalender Hijriyah & Falak (Kemenag MABIMS, Ummul Qura, Urfi, transisi Maghrib) + jadwal Manaqib CMS.
📖 Quran Hub (pencarian 6.236 ayat, favorit & penanda tilawah, Mushaf Kemenag RI 604 halaman).
🔋 Panduan Optimasi Baterai OEM, Notifikasi Syuruq/Isyroq & Tarhim Subuh, serta Smart Sync hemat kuota.

📱 Tersedia di Android & iOS/Web:
• Google Play Store: ${PLAY_STORE_URL}
• Web App iOS/Safari: https://robithoh-app.vercel.app

Barokallohu fiikum! 🙏✨`;

  const handleCopyShare = () => {
    navigator.clipboard.writeText(shareText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-white border border-border-hairline rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto text-on-surface"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-on-surface transition-colors z-20 cursor-pointer"
          aria-label="Tutup Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge & Title */}
        <div className="relative z-10 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-soft border border-primary/20 text-xs font-bold text-primary mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Rilis Resmi Terbaru</span>
            <span className="px-2 py-0.2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
              v2.3.2
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight leading-tight">
            Robithoh App <span className="text-primary">v2.3.2</span> Resmi Hadir di{' '}
            <span className="text-gold-accent">Google Play &amp; Web App</span>! 🎉
          </h3>
          <p className="text-text-muted text-sm mt-1">
            Pembaruan v2.3.2 membawa optimasi egress Supabase &amp; smart sync hemat kuota, pemisahan menu Customer Service &amp; Kerjasama/Bisnis, Panduan Fitur, serta seluruh inovasi v2.1.0–v2.3.1.
          </p>
        </div>

        {/* Features & Changelog Section */}
        <div className="space-y-5 relative z-10">
          
          {/* New Features Highlights (Grid) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
              <span>Sorotan Fitur Utama (v2.1.0 – v2.3.2):</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-surface-warm border border-border-hairline flex items-start gap-3.5 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-red-soft text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Smart Digital Tasbih Merah-Putih</h5>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Untaian butir tasbih merah-putih dengan kurva Bezier interaktif, respon haptik taktil, serta preset Dzikir Jahr 165x &amp; Wirid Kemalaikatan.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-warm border border-border-hairline flex items-start gap-3.5 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Timer Tawajjuh 129 Detik</h5>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Pengatur waktu tawajjuh interaktif 129 detik dilengkapi metronom berirama, efek pulsing halo, dan mode floating overlay.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-warm border border-border-hairline flex items-start gap-3.5 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-gold-light text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
                  <Calendar className="w-4.5 h-4.5 text-gold-accent" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Kalender Hijriyah &amp; Falak</h5>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Hisab Kemenag MABIMS, Ummul Qura, dan Urfi lengkap dengan transisi Maghrib serta sinkronisasi jadwal Manaqib CMS ke kalender mobile.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-warm border border-border-hairline flex items-start gap-3.5 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Quran Hub &amp; Mushaf Kemenag RI</h5>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Pencarian cepat 6.236 ayat, favorit &amp; penanda tilawah otomatis, serta Mushaf standar Kemenag RI 604 halaman 100% offline.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-warm border border-border-hairline flex items-start gap-3.5 shadow-xs sm:col-span-2">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                  <BatteryCharging className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Optimasi Baterai OEM, Syuruq/Tarhim &amp; Smart Sync</h5>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Panduan Optimasi Baterai OEM (Xiaomi, Oppo, Vivo, Infinix, dll.), banner akurasi notifikasi sholat, notifikasi Syuruq/Isyroq &amp; Tarhim Subuh, serta smart sync Supabase hemat kuota.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* System Fixes Box */}
          <div className="p-4 rounded-2xl bg-surface-warm border border-border-hairline space-y-2 shadow-xs">
            <h5 className="text-xs font-bold text-on-surface flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-gold-accent" />
              <span>Riwayat Pembaruan v2.1.0 – v2.3.2:</span>
            </h5>
            <ul className="text-xs text-text-muted space-y-1.5 pl-4 list-disc">
              <li><strong className="text-on-surface">v2.3.2:</strong> Optimasi egress Supabase &amp; smart sync hemat kuota, pemisahan menu Customer Service &amp; Kerjasama/Bisnis (<span className="font-mono">+62 878-2288-2668</span>), serta menu Panduan Fitur di bagian Informasi.</li>
              <li><strong className="text-on-surface">v2.3.1:</strong> Panduan Optimasi Baterai OEM (Xiaomi, Oppo, Vivo, Infinix, dll.), banner akurasi notifikasi sholat, serta persistensi tema gelap dan pengaturan pra-adzan di SQLite lokal.</li>
              <li><strong className="text-on-surface">v2.3.0:</strong> Smart Digital Tasbih (butir merah-putih kurva Bezier interaktif &amp; haptik), Interactive Timer Tawajjuh 129 Detik (metronom, pulsing halo, floating overlay), serta sinkronisasi jadwal Manaqib CMS ke kalender mobile.</li>
              <li><strong className="text-on-surface">v2.1.0 – v2.2.0:</strong> Kalender Hijriyah &amp; Falak (MABIMS, Ummul Qura, Urfi, transisi Maghrib), Robithoh Design System (RDS), notifikasi Syuruq/Isyroq &amp; Tarhim Subuh, Quran Hub (6.236 ayat, favorit, Mushaf 604 hal), serta akses Web App iOS/Safari (<span className="font-mono">robithoh-app.vercel.app</span>).</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
              onClick={handleConfetti}
              className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-primary hover:bg-primary/90 text-white text-sm font-extrabold shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <Smartphone className="w-4 h-4 text-gold-accent group-hover:scale-110 transition-transform" />
              <span>Perbarui di Google Play Store</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <button
              onClick={handleCopyShare}
              className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-surface-warm hover:bg-slate-100 border border-border-hairline text-on-surface font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
              title="Salin Pesan Rilis untuk Dibagikan ke WhatsApp"
            >
              {copiedShare ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">Pesan Disalin!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-primary" />
                  <span>Bagikan Pesan</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-text-muted text-center sm:text-left">
            Bantu bagikan kabar gembira ini ke ikhwan, akhwat, dan grup lainnya. Barokallohu fiikum! 🙏✨
          </p>

        </div>

      </div>
    </div>
  );
};
