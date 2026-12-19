import { Check, Copy, ExternalLink, Instagram, Mail, Phone, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'instagram' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async (value: string, field: 'phone' | 'email' | 'instagram') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSendMail = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Brand Partner'}`,
    );
    const body = encodeURIComponent(
      `Hi Khushi,\n\n${message.trim()}\n\nBest,\n${senderName.trim() || 'Name'}${
        senderEmail.trim() ? `\n(${senderEmail.trim()})` : ''
      }`,
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-20 pb-20 pt-8 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[#E9D4E3] bg-gradient-to-br from-white via-[#FDF5FA] to-[#F5E4EF] p-7 shadow-[0_18px_50px_-25px_rgba(59,23,77,0.16)] sm:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Contact Info & Placeholders */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#8C3B6B]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2A0E38] text-balance">
                Let&apos;s build your next campaign.
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#4C3A57]">
                {PORTFOLIO_PROFILE.contact.locationNote}
              </p>

              <div className="mt-8 space-y-4">
                {/* Phone Contact Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#EADAE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EAF3] text-[#3B174D]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#7A3E65]">Phone</p>
                      <a
                        href={`tel:${PORTFOLIO_PROFILE.contact.phone}`}
                        className="block truncate font-display text-base font-semibold tabular-nums text-[#2A0E38] hover:text-[#6B2D84]"
                      >
                        {PORTFOLIO_PROFILE.contact.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.contact.phone, 'phone')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E4CFE0] bg-[#FCF7FA] px-3.5 py-2 text-xs font-medium text-[#3B174D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B24E84] hover:bg-white"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3B174D]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Email Placeholder Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#EADAE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EAF3] text-[#3B174D]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#7A3E65]">Email</p>
                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                        className="block truncate font-display text-base font-semibold text-[#2A0E38] hover:text-[#6B2D84]"
                      >
                        {PORTFOLIO_PROFILE.contact.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.contact.email, 'email')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E4CFE0] bg-[#FCF7FA] px-3.5 py-2 text-xs font-medium text-[#3B174D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B24E84] hover:bg-white"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3B174D]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Instagram Placeholder Card */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#EADAE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EAF3] text-[#3B174D]">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#7A3E65]">Instagram</p>
                      <a
                        href={PORTFOLIO_PROFILE.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 truncate font-display text-base font-semibold text-[#2A0E38] hover:text-[#6B2D84]"
                      >
                        <span className="truncate">{PORTFOLIO_PROFILE.contact.instagramHandle}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8C3B6B]" />
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(PORTFOLIO_PROFILE.contact.instagramHandle, 'instagram')
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E4CFE0] bg-[#FCF7FA] px-3.5 py-2 text-xs font-medium text-[#3B174D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B24E84] hover:bg-white"
                  >
                    {copiedField === 'instagram' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3B174D]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Lightweight Direct Message Composer */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSendMail}
                className="rounded-2xl border border-[#EADAE5] bg-white p-6 shadow-[0_8px_28px_-18px_rgba(59,23,77,0.1)] sm:p-7"
              >
                <h3 className="font-display text-lg font-semibold text-[#2A0E38]">
                  Send a quick note
                </h3>
                <p className="mt-1 text-xs text-[#6E5A79]">
                  Opens your default email client addressed directly to Khushi.
                </p>

                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D5E3] bg-[#FCF9FB] px-3.5 py-2.5 text-sm text-[#2A0E38] placeholder:text-[#9D89A8] focus:border-[#3B174D] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D5E3] bg-[#FCF9FB] px-3.5 py-2.5 text-sm text-[#2A0E38] placeholder:text-[#9D89A8] focus:border-[#3B174D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#4C3A57]"
                    >
                      Project or Partnership Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your brand, UGC campaign, AI ad concept, or sales goals..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#E6D5E3] bg-[#FCF9FB] px-3.5 py-2.5 text-sm text-[#2A0E38] placeholder:text-[#9D89A8] focus:border-[#3B174D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3B174D] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#52216B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Compose Email</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
