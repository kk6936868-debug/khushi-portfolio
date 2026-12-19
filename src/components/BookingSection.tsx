import { AlertCircle, CalendarCheck, CheckCircle2, Lock, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useState, type FormEvent } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { DatePickerField } from './DatePickerField';
import { OwnerBookingsModal } from './OwnerBookingsModal';

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()\-\s]{7,20}$/;
const PHONE_DIGIT_PATTERN = /\d/;
const DATE_PATTERN = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  projectDetails?: string;
}

interface ConfirmedBookingSummary {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  projectDetails?: string;
}

function generateBookingId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `booking-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function formatDisplayDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function BookingSection() {
  const shouldReduceMotion = useReducedMotion();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [projectDetails, setProjectDetails] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBookingSummary | null>(
    null,
  );
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedDetails = projectDetails.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      nextErrors.fullName = 'Please enter your full name (2–100 characters).';
    }
    if (
      trimmedEmail.length < 5 ||
      trimmedEmail.length > 160 ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!PHONE_PATTERN.test(trimmedPhone) || !PHONE_DIGIT_PATTERN.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (7–20 digits or + / -).';
    }
    if (!DATE_PATTERN.test(preferredDate)) {
      nextErrors.preferredDate = 'Please select a preferred date from the calendar.';
    }
    if (trimmedDetails.length > 1000) {
      nextErrors.projectDetails = 'Please keep project details under 1,000 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const bookingId = generateBookingId();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedDetails = projectDetails.trim();

    const payload: Record<string, unknown> = {
      fullName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      preferredDate,
      status: 'pending',
      createdAt: serverTimestamp(),
    };

    if (trimmedDetails.length > 0) {
      payload.projectDetails = trimmedDetails;
    }

    const path = `bookings/${bookingId}`;
    try {
      await setDoc(doc(db, 'bookings', bookingId), payload);
      setConfirmedBooking({
        referenceId: bookingId.slice(0, 8).toUpperCase(),
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        preferredDate,
        projectDetails: trimmedDetails || undefined,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setPreferredDate('');
      setProjectDetails('');
    } catch (error) {
      setSubmitError(
        'Could not save your booking request right now. Please try again or reach out via email.',
      );
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  const emailCopyHref = confirmedBooking
    ? `mailto:${PORTFOLIO_PROFILE.contact.email}?subject=${encodeURIComponent(
        `Booking Request #${confirmedBooking.referenceId} — ${confirmedBooking.fullName}`,
      )}&body=${encodeURIComponent(
        `Hi Khushi,\n\nI just submitted a booking request:\n• Name: ${confirmedBooking.fullName}\n• Preferred Date: ${formatDisplayDate(
          confirmedBooking.preferredDate,
        )}\n• Email: ${confirmedBooking.email}\n• Phone: ${confirmedBooking.phone}${
          confirmedBooking.projectDetails
            ? `\n• Project Details: ${confirmedBooking.projectDetails}`
            : ''
        }\n\nLooking forward to connecting!`,
      )}`
    : '';

  return (
    <section
      id="booking"
      className="scroll-mt-20 border-t border-[#EFE2EB] bg-gradient-to-b from-[#FCF7FA] to-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Editorial Intro */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#8C3B6B]">Booking</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2A0E38] text-balance sm:text-3xl">
                Reserve a call or campaign slot.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#4C3A57]">
                Choose a date that works for you and share a few details about your UGC video,
                AI/CGI ad, content package, or sales consultation.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#EFE2EB] pt-6 text-sm text-[#4C3A57]">
                <p>
                  <span className="font-semibold text-[#2A0E38]">Response time:</span>{' '}
                  Usually within 24 hours by email or phone.
                </p>
                <p>
                  <span className="font-semibold text-[#2A0E38]">What to include:</span>{' '}
                  Brand name, campaign goal, or preferred deliverables (optional).
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                type="button"
                onClick={() => setOwnerModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A6585] transition-colors hover:text-[#3B174D]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Manage saved bookings</span>
              </button>
            </div>
          </div>

          {/* Right Booking Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#EADAE5] bg-white p-6 shadow-[0_14px_40px_-22px_rgba(59,23,77,0.14)] sm:p-8">
              {confirmedBooking ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 text-[#3B174D]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EAF3]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#8C3B6B]">
                        Request saved · Ref #{confirmedBooking.referenceId}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#2A0E38]">
                        Booking request received
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4C3A57]">
                    Thank you, <span className="font-medium text-[#2A0E38]">{confirmedBooking.fullName}</span>. Your booking request has been saved and Khushi will reach out soon to confirm.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#F0E3EC] bg-[#FCF7FA] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#7A3E65]">Preferred Date</dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#2A0E38]">
                        {formatDisplayDate(confirmedBooking.preferredDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#7A3E65]">Phone Number</dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#2A0E38]">
                        {confirmedBooking.phone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#7A3E65]">Email</dt>
                      <dd className="mt-1 font-medium text-[#2A0E38]">
                        {confirmedBooking.email}
                      </dd>
                    </div>
                    {confirmedBooking.projectDetails && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-[#7A3E65]">Project Details</dt>
                        <dd className="mt-1 text-[#4C3A57]">
                          {confirmedBooking.projectDetails}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="rounded-xl bg-[#3B174D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#52216B]"
                    >
                      Book Another Date
                    </button>
                    <a
                      href={emailCopyHref}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFC7DA] bg-white px-5 py-2.5 text-sm font-medium text-[#3B174D] transition-colors hover:border-[#B24E84] hover:bg-[#FCF7FA]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email a Copy</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Full Name <span className="text-[#B42318]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        maxLength={100}
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Priya Mehta"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#2A0E38] placeholder:text-[#9D89A8] focus:bg-white focus:outline-none ${
                          errors.fullName
                            ? 'border-[#B42318] bg-[#FFF8F8] focus:border-[#B42318]'
                            : 'border-[#E6D5E3] bg-[#FCF9FB] focus:border-[#3B174D]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B42318]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Email <span className="text-[#B42318]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="priya@brand.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#2A0E38] placeholder:text-[#9D89A8] focus:bg-white focus:outline-none ${
                          errors.email
                            ? 'border-[#B42318] bg-[#FFF8F8] focus:border-[#B42318]'
                            : 'border-[#E6D5E3] bg-[#FCF9FB] focus:border-[#3B174D]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B42318]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Phone Number <span className="text-[#B42318]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        maxLength={20}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm tabular-nums text-[#2A0E38] placeholder:text-[#9D89A8] focus:bg-white focus:outline-none ${
                          errors.phone
                            ? 'border-[#B42318] bg-[#FFF8F8] focus:border-[#B42318]'
                            : 'border-[#E6D5E3] bg-[#FCF9FB] focus:border-[#3B174D]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B42318]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Preferred Date <span className="text-[#B42318]">*</span>
                      </label>
                      <div className="mt-1.5">
                        <DatePickerField
                          id="booking-date"
                          value={preferredDate}
                          hasError={Boolean(errors.preferredDate)}
                          onChange={(isoDate) => {
                            setPreferredDate(isoDate);
                            if (errors.preferredDate) {
                              setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                            }
                          }}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B42318]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="booking-details"
                        className="block text-xs font-medium text-[#4C3A57]"
                      >
                        Project Details <span className="text-[#7A6585]">(Optional)</span>
                      </label>
                      {projectDetails.length > 0 && (
                        <span className="text-[11px] tabular-nums text-[#7A6585]">
                          {projectDetails.length}/1000
                        </span>
                      )}
                    </div>
                    <textarea
                      id="booking-details"
                      rows={4}
                      maxLength={1000}
                      value={projectDetails}
                      onChange={(e) => {
                        setProjectDetails(e.target.value);
                        if (errors.projectDetails) {
                          setErrors((prev) => ({ ...prev, projectDetails: undefined }));
                        }
                      }}
                      placeholder="Share your brand name, campaign type, timeline, or anything else helpful..."
                      className={`mt-1.5 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm text-[#2A0E38] placeholder:text-[#9D89A8] focus:bg-white focus:outline-none ${
                        errors.projectDetails
                          ? 'border-[#B42318] bg-[#FFF8F8] focus:border-[#B42318]'
                          : 'border-[#E6D5E3] bg-[#FCF9FB] focus:border-[#3B174D]'
                      }`}
                    />
                    {errors.projectDetails && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B42318]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.projectDetails}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="flex items-start gap-2 rounded-xl border border-[#F2C6C6] bg-[#FFF8F8] px-4 py-3 text-xs text-[#B42318]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3B174D] px-6 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(59,23,77,0.4)] transition-all duration-150 hover:bg-[#52216B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>
                      {submitting ? 'Saving Booking Request...' : 'Confirm Booking Request'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <OwnerBookingsModal
        open={ownerModalOpen}
        onClose={() => setOwnerModalOpen(false)}
      />
    </section>
  );
}
