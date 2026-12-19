import { Check, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectSlot } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectSlot | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F0B29]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#EADAE5] bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#3B174D] shadow-sm transition-colors hover:bg-[#FAF1F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D]"
        >
          <X className="h-5 w-5" />
        </button>

        {project.imageUrl ? (
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7EBF3]">
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] w-full flex-col justify-end bg-gradient-to-br from-[#3B174D] via-[#59246F] to-[#8C3B6B] p-8 text-white">
            <p className="text-xs font-medium text-white/80">
              {project.category} · {project.format}
            </p>
            <h4 className="mt-2 font-display text-2xl font-bold">{project.title}</h4>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C3B6B]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#6E5A79]">{project.format}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#6E5A79]">{project.statusLabel}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2A0E38]"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-[#4C3A57]">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[#F0E3EC] pt-5">
            <p className="text-xs font-semibold tracking-wide text-[#7A3E65]">
              Included Deliverables
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#3B174D]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#9B3D74]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#EFE2EB] bg-[#FCF7FA] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#5C4866]">
              To add your real video or sample link here later, update{' '}
              <span className="font-medium text-[#3B174D]">mediaPlaceholderUrl</span> in{' '}
              <span className="font-medium text-[#3B174D]">src/data/portfolio.ts</span>.
            </p>
            {project.mediaPlaceholderUrl ? (
              <a
                href={project.mediaPlaceholderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B174D] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#52216B]"
              >
                <span>Open Sample</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#3B174D] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#52216B]"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
