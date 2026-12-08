import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onStartSimilar,
}: ProjectDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      closeBtnRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050B17]/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-[24px] bg-[#0A1428] border border-white/15 text-white overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-white/10">
          <div>
            <p className="font-label text-xs uppercase tracking-wider text-[#25A4F0]">
              {project.subtitle}
            </p>
            <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold mt-1">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-white/15 text-[#D1D5DB] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#050B17]">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-auto block object-cover"
            />
          </div>

          <div className="space-y-3">
            <p className="text-base text-[#D1D5DB] leading-relaxed">{project.scopeSummary}</p>
            <p className="text-xs text-[#9CA3AF] font-label">
              Interim project preview — full case study content and external links are pending final owner confirmation.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSimilar();
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0693E3] hover:bg-[#006DAA] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Discuss a similar project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center min-h-[44px] px-4 py-2 text-sm text-[#D1D5DB] hover:text-white cursor-pointer"
            >
              Back to Selected Work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
