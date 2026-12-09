import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

interface EnquiryModalProps {
  isOpen: boolean;
  preselectedService?: string;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

export function EnquiryModal({
  isOpen,
  preselectedService,
  onClose,
  onNavigate,
}: EnquiryModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      closeBtnRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--theme-overlay)] overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-none bg-[var(--theme-surface)] text-[var(--theme-text)] border border-[var(--theme-border)] p-6 sm:p-8 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-label uppercase text-[var(--theme-accent-text)]">
              GET IN TOUCH
            </p>
            <h2
              id="enquiry-modal-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)] mt-1"
            >
              Start a project.
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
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
