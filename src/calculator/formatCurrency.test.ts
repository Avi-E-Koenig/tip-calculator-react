import { formatCurrency } from './formatCurrency';

describe('formatCurrency', () => {
  it('always shows two decimals', () => {
    expect(formatCurrency(0)).toBe('$0.00');
    expect(formatCurrency(5)).toBe('$5.00');
    expect(formatCurrency(5.5)).toBe('$5.50');
  });

  it('rounds to the nearest cent', () => {
    expect(formatCurrency(4.2765)).toBe('$4.28');
    expect(formatCurrency(32.784)).toBe('$32.78');
  });

  it('groups thousands', () => {
    expect(formatCurrency(1234567.891)).toBe('$1,234,567.89');
  });
});
