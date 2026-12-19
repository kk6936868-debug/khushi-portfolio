import { Briefcase, Camera, Clapperboard, Layers, PhoneCall } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILLS, type SkillItem } from '../data/portfolio';

function renderSkillIcon(iconName: SkillItem['iconName']) {
  switch (iconName) {
    case 'video':
      return <Clapperboard className="h-5 w-5" />;
    case 'sparkles':
      return <Layers className="h-5 w-5" />;
    case 'camera':
      return <Camera className="h-5 w-5" />;
    case 'briefcase':
      return <Briefcase className="h-5 w-5" />;
  }
}

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-[#EFE2EB] bg-gradient-to-b from-[#FCF7FA] to-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8C3B6B]">Core Skills</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2A0E38] text-balance sm:text-3xl">
            Creative execution backed by sales and automation.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILLS.map((skill, idx) => (
            <motion.article
              key={skill.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-2xl border border-[#EADAE5] bg-white p-6 shadow-[0_8px_28px_-18px_rgba(59,23,77,0.1)] transition-all duration-200 hover:-translate-y-1 hover:border-[#CCA8C7] hover:shadow-[0_18px_40px_-20px_rgba(59,23,77,0.18)] sm:p-7"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EAF3] text-[#3B174D] transition-colors duration-200 group-hover:bg-[#3B174D] group-hover:text-white">
                    {renderSkillIcon(skill.iconName)}
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#2A0E38]">
                    {skill.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4C3A57] sm:text-[0.95rem]">
                  {skill.description}
                </p>
              </div>

              {skill.techHighlight && (
                <div className="mt-5 flex items-start gap-2.5 border-t border-[#F3E7F0] pt-4 text-sm font-medium text-[#5F2458]">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#9B3D74]" />
                  <span>{skill.techHighlight}</span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
