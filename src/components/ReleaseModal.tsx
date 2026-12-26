import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Modal } from './Modal';
import { APP_VERSION, PLAY_STORE_URL, WEB_APP_URL, latestRelease, releases } from '../data/releaseData';

interface ReleaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const previousReleases = releases.slice(1);

const shareText = `Robithoh ${APP_VERSION} sudah rilis!

Alhamdulillah, pembaruan aplikasi amaliyah dan ibadah Robithoh sudah tersedia. Yang baru:
${latestRelease.changes.map((change) => `• ${change}`).join('\n')}

Android (Google Play): ${PLAY_STORE_URL}
iPhone & iPad (Web App): ${WEB_APP_URL}

Barokallohu fiikum!`;

export const ReleaseModal: React.FC<ReleaseModalProps> = ({ isOpen, onClose }) => {
  const [copiedShare, setCopiedShare] = useState(false);

  const handleCopyShare = () => {
    navigator.clipboard.writeText(shareText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="release-modal-title"
      panelClassName="relative w-full max-w-2xl bg-white border border-border-hairline rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-on-surface"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-on-surface transition-colors z-20 cursor-pointer"
        aria-label="Tutup"
      >
        <X className="w-5 h-5" />
      </button>

      <h3 id="release-modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight pr-14">
        Yang baru di Robithoh <span className="text-primary">{APP_VERSION}</span>
      </h3>

      <ul className="mt-5 space-y-2.5 pl-5 list-disc marker:text-primary text-sm sm:text-base leading-relaxed">
        {latestRelease.changes.map((change) => (
          <li key={change}>{change}</li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col sm:flex-row items-center gap-3">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:flex-1 min-h-12 py-3 px-5 rounded-2xl bg-primary hover:bg-primary/90 text-white text-sm font-extrabold shadow-md transition-colors flex items-center justify-center gap-2.5"
        >
          Buka di Google Play
        </a>

        <button
          type="button"
          onClick={handleCopyShare}
          aria-live="polite"
          className="w-full sm:w-auto min-h-12 py-3 px-5 rounded-2xl bg-surface-warm hover:bg-slate-100 border border-border-hairline font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          {copiedShare ? 'Pesan disalin' : 'Salin pesan untuk dibagikan'}
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-border-hairline space-y-5">
        <h4 className="text-base font-bold">Pembaruan sebelumnya</h4>
        {previousReleases.map((release) => (
          <div key={release.version}>
            <h5 className="text-sm font-bold">{release.version}</h5>
            <ul className="mt-1.5 space-y-1 pl-5 list-disc text-sm text-text-muted leading-relaxed">
              {release.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Modal>
  );
};
