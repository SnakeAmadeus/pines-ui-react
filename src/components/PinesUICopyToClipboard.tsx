import { useEffect, useRef, useState, type ButtonHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUICopyToClipboard.scss';

export interface CopyToClipboardProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** The text written to the clipboard on click. */
  text: string;
  /** Idle button label. */
  label?: string;
  /** Label shown after a successful copy. */
  copiedLabel?: string;
  /** How long (ms) the success state stays visible. */
  notificationDuration?: number;
  /** Button background while the success state is shown; any CSS color. */
  successBgColor?: string;
  /** Text/icon color while the success state is shown; any CSS color. Defaults to green. */
  successTextColor?: string;
  /** Show the label text; set false for an icon-only button. */
  showText?: boolean;
}

/**
 * A button that copies text to the clipboard and shows a confirmation state.
 *
 * @example
 * ```tsx
 * <CopyToClipboard
 *   text="npm install pines-ui-react"
 *   successBgColor="#22c55e"
 *   successTextColor="#ffffff"
 * />
 * ```
 */
export function CopyToClipboard({
  text,
  label = 'Copy to Clipboard',
  copiedLabel = 'Copied to Clipboard',
  notificationDuration = 3000,
  successBgColor,
  successTextColor,
  showText = true,
  className,
  style,
  onClick,
  ...rest
}: CopyToClipboardProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className={cx(
        'pines-copy',
        copied && 'pines-copy--copied',
        !showText && 'pines-copy--icon-only',
        className,
      )}
      aria-label={showText ? undefined : copied ? copiedLabel : label}
      title={showText ? undefined : copied ? copiedLabel : label}
      style={{
        ...(copied
          ? {
              ...(successBgColor ? { backgroundColor: successBgColor } : null),
              ...(successTextColor ? { color: successTextColor } : null),
            }
          : null),
        ...style,
      }}
      onClick={(event) => {
        // never let a restricted clipboard (iframe/permissions) crash the UI
        try {
          navigator.clipboard?.writeText(text)?.catch(() => {});
        } catch {
          /* ignore */
        }
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), notificationDuration);
        onClick?.(event);
      }}
      {...rest}
    >
      {copied ? (
        <>
          {showText && <span className="pines-copy__copied">{copiedLabel}</span>}
          <svg
            className="pines-copy__icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.35 3.836a2.25 2.25 0 0 0-.1.664c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3l1.5 1.5 3-3.75"
            />
          </svg>
        </>
      ) : (
        <>
          {showText && <span>{label}</span>}
          <svg
            className="pines-copy__icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0a2.25 2.25 0 0 0-.1.664c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
            />
          </svg>
        </>
      )}
    </button>
  );
}
