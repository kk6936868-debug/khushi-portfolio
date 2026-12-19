import { ArrowUpRight, Film, Image as ImageIcon, Layers, Mic } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  WORK_SLOTS,
  type ProjectCategory,
  type ProjectSlot,
} from '../data/portfolio';

interface WorkSectionProps {
  onSelectProject: (project: ProjectSlot) => void;
}

function EditorialSlotArt({ slot }: { slot: ProjectSlot }) {
  const palette =
    slot.accentStyle === 'plum'
      ? 'from-[#3B174D] via-[#53226C] to-[#7A3B74] text-white'
      : slot.accentStyle === 'rose'
        ? 'from-[#F9E4F0] via-[#F3D1E4] to-[#EAD7E9] text-[#3B174D]'
        : 'from-[#FCF8FB] via-[#F6EBF3] to-[#EFE1EC] text-[#3B174D]';

  const icon =
    slot.category === 'UGC Videos' ? (
      <Film className="h-6 w-6" />
    ) : slot.category === 'AI & CGI Ads' ? (
      <Layers className="h-6 w-6" />
    ) : (
      <Mic className="h-6 w-6" />
    );

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br p-6 ${palette}`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            slot.accentStyle === 'plum'
              ? 'bg-white/15 text-white'
              : 'bg-white/85 text-[#3B174D] shadow-xs'
          }`}
        >
          {icon}
        </div>
        <span
          className={`text-xs font-medium ${
            slot.accentStyle === 'plum' ? 'text-white/75' : 'text-[#7A3E65]'
          }`}
        >
          {slot.format}
        </span>
      </div>

      {/* Subtle architectural frame lines */}
      <div className="my-auto py-3">
        <div
          className={`h-px w-full ${
            slot.accentStyle === 'plum' ? 'bg-white/20' : 'bg-[#3B174D]/12'
          }`}
        />
        <p
          className={`mt-3 font-display text-base font-semibold ${
            slot.accentStyle === 'plum' ? 'text-white' : 'text-[#2A0E38]'
          }`}
        >
          {slot.title}
        </p>
        <p
          className={`mt-1 text-xs ${
            slot.accentStyle === 'plum' ? 'text-white/75' : 'text-[#6A4C78]'
          }`}
        >
          Ready for your uploaded reel or campaign link
        </p>
      </div>
    </div>
  );
}

function ProjectCardMedia({ slot }: { slot: ProjectSlot }) {
  const [imgError, setImgError] = useState(false);

  if (!slot.imageUrl || imgError) {
    return <EditorialSlotArt slot={slot} />;
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F7EBF3]">
      <img
        src={slot.imageUrl}
        alt={slot.title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0E38]/30 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
    </div>
  );
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? WORK_SLOTS
      : WORK_SLOTS.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8C3B6B]">Work & Projects</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2A0E38] text-balance sm:text-3xl">
              Sample showcase ready for your reels and campaigns.
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EADAE5] bg-[#FAF3F8] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D] ${
                    isActive
                      ? 'bg-[#3B174D] text-white shadow-xs'
                      : 'text-[#5A4566] hover:bg-white hover:text-[#3B174D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EADAE5] bg-white text-left shadow-[0_8px_28px_-18px_rgba(59,23,77,0.1)] transition-all duration-200 hover:-translate-y-1 hover:border-[#CCA8C7] hover:shadow-[0_18px_40px_-20px_rgba(59,23,77,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#F2E7EF]">
                <ProjectCardMedia slot={project} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  {/* Unboxed clean metadata with typographic separator */}
                  <div className="flex items-center gap-2 text-xs font-medium text-[#8C3B6B]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6E5A79]">{project.format}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#2A0E38] group-hover:text-[#4F1D68]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#52405C]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F3E8F0] pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#7A6585]">
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>{project.statusLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#3B174D] whitespace-nowrap shrink-0">
                    <span>Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
