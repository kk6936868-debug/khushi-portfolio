import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface DatePickerFieldProps {
  id: string;
  value: string;
  onChange: (isoDate: string) => void;
  hasError?: boolean;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIsoDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  return parsed;
}

function formatReadableDate(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) return '';
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function DatePickerField({ id, value, onChange, hasError }: DatePickerFieldProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = toIsoDate(today);

  const initialDate = parseIsoDate(value) ?? today;
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const canGoPrevMonth =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const dayCells: (number | null)[] = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B174D] ${
          hasError
            ? 'border-[#B42318] bg-[#FFF8F8] text-[#2A0E38]'
            : open
              ? 'border-[#3B174D] bg-white text-[#2A0E38]'
              : 'border-[#E6D5E3] bg-[#FCF9FB] text-[#2A0E38] hover:border-[#CCA8C7] hover:bg-white'
        }`}
      >
        <span className={value ? 'text-[#2A0E38]' : 'text-[#9D89A8]'}>
          {value ? formatReadableDate(value) : 'Select your preferred date'}
        </span>
        <Calendar className="h-4 w-4 shrink-0 text-[#8C3B6B]" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose preferred booking date"
          className="absolute left-0 right-0 z-30 mt-2 rounded-2xl border border-[#EADAE5] bg-white p-4 shadow-[0_20px_48px_-16px_rgba(59,23,77,0.22)] sm:right-auto sm:w-[304px]"
        >
          {/* Month navigation */}
          <div className="flex items-center justify-between pb-3">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={!canGoPrevMonth}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#3B174D] transition-colors hover:bg-[#FAF1F7] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="font-display text-sm font-semibold text-[#2A0E38]">
              {MONTHS[viewMonth]} {viewYear}
            </span>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#3B174D] transition-colors hover:bg-[#FAF1F7]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday headings */}
          <div className="grid grid-cols-7 gap-1 pb-1 text-center text-[11px] font-medium text-[#7A6585]">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1">
            {dayCells.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} />;
              }

              const cellDate = new Date(viewYear, viewMonth, day);
              const cellIso = toIsoDate(cellDate);
              const isPast = cellDate < today;
              const isSelected = cellIso === value;
              const isToday = cellIso === todayIso;

              return (
                <button
                  key={cellIso}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    onChange(cellIso);
                    setOpen(false);
                  }}
                  aria-label={formatReadableDate(cellIso)}
                  aria-pressed={isSelected}
                  className={`flex h-9 w-full items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3B174D] ${
                    isSelected
                      ? 'bg-[#3B174D] text-white'
                      : isPast
                        ? 'cursor-not-allowed text-[#C8B9CF]'
                        : isToday
                          ? 'bg-[#F9EAF3] font-semibold text-[#3B174D] hover:bg-[#F2D5E6]'
                          : 'text-[#2A0E38] hover:bg-[#FAF1F7]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
