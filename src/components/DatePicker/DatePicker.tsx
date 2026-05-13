import { useEffect, useId, useRef, useState } from 'react';
import './DatePicker.scss';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function formatDisplay(d: Date | null) {
  if (!d) return '';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

interface DatePickerProps {
  label?: string;
  value?: Date | null;
  onChange?: (date: Date) => void;
  min?: Date;
  max?: Date;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export default function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
  placeholder = 'Select date',
  disabled,
  className,
}: DatePickerProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(() => {
    const base = value ?? new Date();
    return { year: base.getFullYear(), month: base.getMonth() };
  });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: PointerEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  function prevMonth() {
    setCursor((c) => {
      const m = c.month === 0 ? 11 : c.month - 1;
      const y = c.month === 0 ? c.year - 1 : c.year;
      return { year: y, month: m };
    });
  }

  function nextMonth() {
    setCursor((c) => {
      const m = c.month === 11 ? 0 : c.month + 1;
      const y = c.month === 11 ? c.year + 1 : c.year;
      return { year: y, month: m };
    });
  }

  function selectDay(day: number) {
    const d = new Date(cursor.year, cursor.month, day);
    onChange?.(d);
    setOpen(false);
  }

  function isDisabledDay(day: number) {
    const d = startOfDay(new Date(cursor.year, cursor.month, day));
    if (min && d < startOfDay(min)) return true;
    if (max && d > startOfDay(max)) return true;
    return false;
  }

  const totalDays = getDaysInMonth(cursor.year, cursor.month);
  const firstDay = getFirstDayOfWeek(cursor.year, cursor.month);
  const cells: (number | null)[] = [
    ...Array<null>(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div
      ref={wrapperRef}
      className={['date-picker', disabled && 'date-picker--disabled', className].filter(Boolean).join(' ')}
    >
      {label && (
        <label className="date-picker__label" htmlFor={id}>
          {label}
        </label>
      )}
      <button
        id={id}
        type="button"
        className={['date-picker__trigger', open && 'date-picker__trigger--open'].filter(Boolean).join(' ')}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value ? '' : 'date-picker__placeholder'}>
          {value ? formatDisplay(value) : placeholder}
        </span>
        <svg
          className="date-picker__icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </button>

      {open && (
        <div className="date-picker__popover" role="dialog" aria-label="Date picker">
          <div className="date-picker__header">
            <button
              type="button"
              className="date-picker__nav"
              onClick={prevMonth}
              aria-label="Previous month"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <span className="date-picker__month-label">
              {MONTHS[cursor.month]} {cursor.year}
            </span>
            <button
              type="button"
              className="date-picker__nav"
              onClick={nextMonth}
              aria-label="Next month"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div className="date-picker__grid">
            {DAYS.map((d) => (
              <span key={d} className="date-picker__day-name">{d}</span>
            ))}
            {cells.map((day, i) => {
              if (!day) return <span key={`empty-${i}`} />;
              const d = new Date(cursor.year, cursor.month, day);
              const selected = value ? isSameDay(d, value) : false;
              const today = isSameDay(d, new Date());
              const off = isDisabledDay(day);
              return (
                <button
                  key={day}
                  type="button"
                  disabled={off}
                  aria-pressed={selected}
                  aria-label={d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  className={[
                    'date-picker__day',
                    selected && 'date-picker__day--selected',
                    today && !selected && 'date-picker__day--today',
                    off && 'date-picker__day--disabled',
                  ].filter(Boolean).join(' ')}
                  onClick={() => !off && selectDay(day)}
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
