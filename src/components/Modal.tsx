import React, { useEffect, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  panelClassName: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, labelledBy, panelClassName, children }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    dialog.showModal();
    // Chrome would otherwise focus the scrollable panel; every panel starts with its close button.
    dialog.querySelector('button')?.focus();
    root.style.overflow = 'hidden';

    return () => {
      dialog.close();
      root.style.overflow = previousOverflow;
      // React has already removed the dialog here, so the browser will not restore focus itself.
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // Chrome can force-close on a repeated Escape without a cancel event.
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none p-4 bg-transparent text-on-surface open:flex items-center justify-center backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className={`enter-dialog ${panelClassName}`}>{children}</div>
    </dialog>
  );
};
