import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import QRCode from 'qrcode';
import { Modal } from './Modal';
import { APP_VERSION, PLAY_STORE_URL, WEB_APP_URL } from '../data/releaseData';

interface DownloadCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadCenterModal: React.FC<DownloadCenterModalProps> = ({ isOpen, onClose }) => {
  const [downloadUrl] = useState(PLAY_STORE_URL);
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    QRCode.toDataURL(downloadUrl, {
      width: 260,
      margin: 2,
      color: {
        dark: '#111113',
        light: '#FFFFFF'
      }
    }).then((url) => {
      setQrDataUrl(url);
    }).catch(console.error);
  }, [downloadUrl]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(downloadUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="download-modal-title"
      panelClassName="relative w-full max-w-2xl bg-white border border-border-hairline rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-on-surface"
    >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-on-surface transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 id="download-modal-title" className="text-2xl font-extrabold text-on-surface tracking-tight pr-14">
          Unduh Robithoh
        </h3>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          <div>
            <h4 className="font-bold text-on-surface">Android</h4>
            <p className="mt-1 text-sm text-text-muted">Lewat Google Play, versi {APP_VERSION}. Gratis dan tanpa iklan.</p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center min-h-12 px-5 rounded-xl bg-primary hover:bg-primary-container text-white text-sm font-bold active:scale-[0.98] transition"
            >
              Unduh di Google Play
            </a>

            <h4 className="mt-8 font-bold text-on-surface">iPhone &amp; iPad</h4>
            <p className="mt-1 text-sm text-text-muted">Buka robithoh-app.vercel.app di Safari, tanpa instalasi.</p>
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center min-h-12 px-5 rounded-xl border border-slate-300 hover:border-primary hover:text-primary text-on-surface text-sm font-bold active:scale-[0.98] transition"
            >
              Buka Web App
            </a>
          </div>

          <div className="flex flex-col items-center text-center">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR Code Google Play Store Robithoh"
                width={260}
                height={260}
                className="w-48 h-48 object-contain border border-border-hairline rounded-2xl"
              />
            ) : (
              <div className="w-48 h-48 bg-slate-100 rounded-2xl flex items-center justify-center text-text-muted text-sm">
                Membuat QR...
              </div>
            )}
            <p className="mt-3 text-sm text-text-muted">Arahkan kamera HP ke QR ini untuk membuka Google Play.</p>
            <button
              type="button"
              onClick={handleCopyLink}
              aria-live="polite"
              className="min-h-11 px-3 text-sm font-bold text-primary underline underline-offset-4 hover:text-primary-container"
            >
              {copiedLink ? 'Tautan tersalin' : 'Salin tautan Google Play'}
            </button>
          </div>
        </div>
    </Modal>
  );
};
