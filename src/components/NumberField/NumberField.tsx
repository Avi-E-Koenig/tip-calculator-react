import type { Ref } from 'react';
import './NumberField.css';

interface NumberFieldProps {
  id: string;
  label: string;
  /** URL of the decorative icon at the start of the box */
  icon: string;
  inputMode: 'decimal' | 'numeric';
  value: string;
  error: string | null;
  onChange: (text: string) => void;
  ref?: Ref<HTMLInputElement>;
}

/**
 * A labelled text input for a number, with its error beside the label.
 * It is type="text" because a number input hides rejected letters from React: they reach onChange
 * as an empty string, and Reset could not clear them.
 */
export function NumberField({
  id,
  label,
  icon,
  inputMode,
  value,
  error,
  onChange,
  ref,
}: NumberFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="number-field">
      <div className="number-field__header">
        <label htmlFor={id}>{label}</label>
        {/* Always in the page, so screen readers announce the text when it appears */}
        <p className="number-field__error" id={errorId} aria-live="polite">
          {error}
        </p>
      </div>
      <div className="number-field__box">
        <img className="number-field__icon" src={icon} alt="" />
        <input
          className="number-field__input"
          id={id}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          placeholder="0"
          maxLength={10}
          value={value}
          aria-invalid={error !== null}
          aria-describedby={errorId}
          onChange={(event) => onChange(event.target.value)}
          ref={ref}
        />
      </div>
    </div>
  );
}
