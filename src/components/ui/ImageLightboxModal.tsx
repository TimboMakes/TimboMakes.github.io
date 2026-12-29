import { useEffect, useRef } from 'react';

export interface LightboxImage {
  src: string;
  fullSrc: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface ImageLightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightboxModal({ image, onClose }: ImageLightboxModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!image) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-5xl rounded-2xl border border-slate-700/80 bg-[#0d1324] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800">
          <div className="min-w-0">
            <h3 id="lightbox-modal-title" className="text-base font-bold text-white truncate">
              {image.title}
            </h3>
            {image.subtitle && (
              <p className="text-xs text-slate-400 truncate">{image.subtitle}</p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close image preview"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            X
          </button>
        </div>

        <div className="relative flex-1 bg-slate-950/95 flex items-center justify-center p-3 sm:p-5 overflow-auto">
          <img
            src={image.src}
            alt={image.alt}
            decoding="async"
            className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-lg border border-slate-800 shadow-xl"
          />
        </div>

        <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-slate-800 bg-[#0b1020]">
          <span className="text-xs text-slate-400">Press Escape or click outside to close</span>
          <a
            href={image.fullSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            Open Full PNG
          </a>
        </div>
      </div>
    </div>
  );
}
