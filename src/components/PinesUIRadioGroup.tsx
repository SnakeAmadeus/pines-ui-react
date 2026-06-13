import {
  createContext,
  useContext,
  useId,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../internal/cx';
import './PinesUIRadioGroup.scss';

interface RadioGroupContextValue {
  name: string;
  value: string | null;
  setValue: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Controlled selected value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  /** Show a pointer cursor when hovering an option (default true). */
  hoverCursor?: boolean;
}

/**
 * A set of mutually-exclusive radio options.
 *
 * @example
 * ```tsx
 * <RadioGroup defaultValue="alpine" onValueChange={…}>
 *   <RadioGroupItem value="tailwind" title="Tailwind CSS" description="A utility-first CSS framework." />
 *   <RadioGroupItem value="alpine" title="Alpine JS" description="A rugged, lightweight JS framework." />
 * </RadioGroup>
 * ```
 */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  hoverCursor = true,
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const autoName = useId();
  const current = value !== undefined ? value : internal;

  const setValue = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <RadioGroupContext.Provider value={{ name: name ?? autoName, value: current, setValue }}>
      <div
        role="radiogroup"
        className={cx(
          'pines-radio-group',
          !hoverCursor && 'pines-radio-group--no-hover-cursor',
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export interface RadioGroupItemProps extends Omit<HTMLAttributes<HTMLLabelElement>, 'title'> {
  value: string;
  /** Bold item title. */
  title?: ReactNode;
  /** Muted description below the title. */
  description?: ReactNode;
  disabled?: boolean;
}

/**
 * A single option within a `RadioGroup`.
 */
export function RadioGroupItem({
  value,
  title,
  description,
  disabled,
  className,
  children,
  ...rest
}: RadioGroupItemProps) {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) throw new Error('RadioGroupItem must be used inside <RadioGroup>');

  // a title-only item (no description, no custom content) centers the radio
  // with its single line and tightens the card
  const compact = description == null && children == null;

  return (
    <label
      className={cx(
        'pines-radio-group__item',
        compact && 'pines-radio-group__item--compact',
        className,
      )}
      {...rest}
    >
      <input
        type="radio"
        className="pines-radio-group__input"
        name={ctx.name}
        value={value}
        checked={ctx.value === value}
        disabled={disabled}
        onChange={() => ctx.setValue(value)}
      />
      <span className="pines-radio-group__body">
        {title && <span className="pines-radio-group__title">{title}</span>}
        {description && <span className="pines-radio-group__description">{description}</span>}
        {children}
      </span>
    </label>
  );
}
