import { ArrowDownRight, ArrowRight, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#FDF4F9] to-[#F5E4EF] pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-[#8C3B6B] sm:text-base">
              {PORTFOLIO_PROFILE.tagline}
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#2A0E38] text-balance sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4C3A57] sm:text-lg">
              {PORTFOLIO_PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3B174D] px-6 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(59,23,77,0.45)] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#52216B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFC7DA] bg-white/90 px-6 py-3 text-sm font-medium text-[#3B174D] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B24E84] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D]"
              >
                <span>Get in Touch</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Portrait Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] max-h-[500px] overflow-hidden rounded-3xl border border-[#EAD5E3] bg-gradient-to-br from-[#F9E8F2] to-[#EBD3E4] shadow-[0_24px_54px_-22px_rgba(59,23,77,0.22)]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImage}
                  alt="Khushi Kumari portrait in studio holding a smartphone gimbal"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 text-[#3B174D] shadow-sm">
                    <User className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-[#3B174D]">
                    {PORTFOLIO_PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-[#6E4F7D]">Creator & Sales Portfolio</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
