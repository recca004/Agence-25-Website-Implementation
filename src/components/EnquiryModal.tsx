import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

interface EnquiryModalProps {
  isOpen: boolean;
  preselectedService?: string;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function EnquiryModal({
  isOpen,
  preselectedService,
  onClose,
  onNavigate,
}: EnquiryModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setHasOpened(true);
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen || !hasOpened) return;
    if (previousFocusRef.current?.isConnected) {
      previousFocusRef.current.focus();
    }
    previousFocusRef.current = null;
  }, [isOpen, hasOpened]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) {
        e.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !dialogRef.current.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !dialogRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!hasOpened) return null;

  return (
    <div
      role="presentation"
      hidden={!isOpen}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--theme-overlay)] overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-heading"
        aria-describedby="enquiry-modal-preview-note"
        tabIndex={-1}
        className="w-full max-w-xl rounded-none bg-[var(--theme-surface)] text-[var(--theme-text)] border border-[var(--theme-border)] p-6 sm:p-8 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-label uppercase text-[var(--theme-accent-text)]">
              PREVIEW ENQUIRY
            </p>
            <h2
              id="enquiry-modal-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)] mt-1"
            >
              Prepare your project enquiry.
            </h2>
            <p
              id="enquiry-modal-preview-note"
              className="mt-2 text-sm text-[var(--theme-text-secondary)] leading-relaxed"
            >
              This preview checks and summarizes your details locally. It does not send an enquiry.
              Your entered information stays in this dialog while you browse this page.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry preview"
            className="w-11 h-11 inline-flex items-center justify-center rounded-none border border-[var(--theme-border)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-alt)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <EnquiryForm
          mode="home"
          preselectedService={preselectedService}
          onNavigate={
            onNavigate
              ? (path) => {
                  onClose();
                  onNavigate(path);
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
