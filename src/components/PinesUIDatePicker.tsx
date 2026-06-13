import { useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { useClickAway } from '../internal/useClickAway';
import './PinesUIDatePicker.scss';

export type DatePickerFormat = 'M d, Y' | 'MM-DD-YYYY' | 'DD-MM-YYYY' | 'YYYY-MM-DD' | 'D d M, Y';

const MONTH_NAMES = [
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
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatDate(date: Date, format: DatePickerFormat): string {
  const dayName = DAY_NAMES[date.getDay()];
  const dd = `0${date.getDate()}`.slice(-2);
  const monthName = MONTH_NAMES[date.getMonth()];
  const monthShort = monthName.substring(0, 3);
  const mm = `0${date.getMonth() + 1}`.slice(-2);
  const yyyy = date.getFullYear();

  switch (format) {
    case 'M d, Y':
      return `${monthShort} ${dd}, ${yyyy}`;
    case 'MM-DD-YYYY':
      return `${mm}-${dd}-${yyyy}`;
    case 'DD-MM-YYYY':
      return `${dd}-${mm}-${yyyy}`;
    case 'YYYY-MM-DD':
      return `${yyyy}-${mm}-${dd}`;
    case 'D d M, Y':
      return `${dayName} ${dd} ${monthShort} ${yyyy}`;
    default:
      return `${monthName} ${dd}, ${yyyy}`;
  }
}

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Controlled selected date. */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date, formatted: string) => void;
  format?: DatePickerFormat;
  placeholder?: string;
}

/**
 * A text field with a pop-up calendar for choosing a date.
 *
 * @example
 * ```tsx
 * <DatePicker
 *   format="M d, Y"
 *   onValueChange={(date, formatted) => …}
 * />
 * ```
 */
export function DatePicker({
  value,
  defaultValue = new Date(),
  onValueChange,
  format = 'M d, Y',
  placeholder = 'Select date',
  className,
  ...rest
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState<Date | null>(defaultValue);
  const selected = value !== undefined ? value : internal;
  const initial = selected ?? new Date();
  const [month, setMonth] = useState(initial.getMonth());
  const [year, setYear] = useState(initial.getFullYear());
  const rootRef = useRef<HTMLDivElement>(null);

  useClickAway(rootRef, open, () => setOpen(false));

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const blankDays = new Date(year, month).getDay();

  const previousMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const isToday = (day: number) =>
    new Date().toDateString() === new Date(year, month, day).toDateString();

  const isSelected = (day: number) =>
    !!selected && selected.toDateString() === new Date(year, month, day).toDateString();

  const dayClicked = (day: number) => {
    const date = new Date(year, month, day);
    if (value === undefined) setInternal(date);
    onValueChange?.(date, formatDate(date, format));
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={cx('pines-date-picker', className)}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
      {...rest}
    >
      <input
        type="text"
        readOnly
        className="pines-date-picker__input"
        placeholder={placeholder}
        value={selected ? formatDate(selected, format) : ''}
        onClick={() => setOpen(!open)}
      />
      <button
        type="button"
        aria-label="Open calendar"
        className="pines-date-picker__icon"
        onClick={() => setOpen(!open)}
      >
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>
      {open && (
        <div className="pines-date-picker__panel">
          <div className="pines-date-picker__header">
            <div>
              <span className="pines-date-picker__month">{MONTH_NAMES[month]}</span>
              <span className="pines-date-picker__year">{year}</span>
            </div>
            <div>
              <button type="button" aria-label="Previous month" className="pines-date-picker__nav" onClick={previousMonth}>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button type="button" aria-label="Next month" className="pines-date-picker__nav" onClick={nextMonth}>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <div className="pines-date-picker__day-names">
            {DAY_NAMES.map((day) => (
              <div key={day} className="pines-date-picker__day-name">
                {day}
              </div>
            ))}
          </div>
          <div className="pines-date-picker__days">
            {Array.from({ length: blankDays }, (_, i) => (
              <div key={`blank-${i}`} className="pines-date-picker__blank" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
              <div key={day} className="pines-date-picker__day-cell">
                <div
                  className={cx(
                    'pines-date-picker__day',
                    isToday(day) && !isSelected(day) && 'pines-date-picker__day--today',
                    isSelected(day) && 'pines-date-picker__day--selected',
                  )}
                  onClick={() => dayClicked(day)}
                >
                  {day}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
