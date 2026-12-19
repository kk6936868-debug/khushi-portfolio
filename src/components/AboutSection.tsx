import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#8C3B6B]">About Me</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2A0E38] text-balance sm:text-3xl">
              {PORTFOLIO_PROFILE.aboutHeading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[#EADAE5] bg-white p-7 shadow-[0_10px_34px_-20px_rgba(59,23,77,0.12)] sm:p-9">
              <div className="space-y-4 text-base leading-relaxed text-[#463650] sm:text-[1.0625rem]">
                {PORTFOLIO_PROFILE.aboutLines.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
