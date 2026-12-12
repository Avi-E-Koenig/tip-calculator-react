/** What a field's text means: a usable number, an error to show, or neither (not filled in yet). */
export interface Reading {
  value: number | null;
  error: string | null;
}

/** Returns an error message, or null when the number is fine. */
type Rule = (value: number) => string | null;

// Digits with an optional decimal point: "12", "12.", "12.5" or ".5"
const NUMBER = /^-?(\d+\.?\d*|\.\d+)$/;

function readNumber(text: string, rule: Rule): Reading {
  const trimmed = text.trim();

  if (trimmed === '') return { value: null, error: null };
  if (!NUMBER.test(trimmed)) return { value: null, error: 'Numbers only' };
  if (trimmed.startsWith('-')) return { value: null, error: 'Must be positive' };

  const value = Number(trimmed);
  const error = rule(value);
  return error ? { value: null, error } : { value, error: null };
}

const notZero: Rule = (value) => (value === 0 ? "Can't be zero" : null);

export function readBill(text: string): Reading {
  return readNumber(text, notZero);
}

/** A tip of 0% is a valid choice. */
export function readTipPercent(text: string): Reading {
  return readNumber(text, () => null);
}

export function readPeople(text: string): Reading {
  return readNumber(
    text,
    (value) => notZero(value) ?? (Number.isInteger(value) ? null : 'Whole number only'),
  );
}
