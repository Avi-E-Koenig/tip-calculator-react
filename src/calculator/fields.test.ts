import { readBill, readPeople, readTipPercent } from './fields';

describe.each([
  { name: 'readBill', read: readBill },
  { name: 'readTipPercent', read: readTipPercent },
  { name: 'readPeople', read: readPeople },
])('$name, rules shared by every field', ({ read }) => {
  it.each(['', '   '])('treats %j as not filled in, which is not an error', (text) => {
    expect(read(text)).toEqual({ value: null, error: null });
  });

  it.each(['abc', '12abc', '1,5', '1e3', '.', '-', '1.2.3'])(
    'rejects %j as not a number',
    (text) => {
      expect(read(text)).toEqual({ value: null, error: 'Numbers only' });
    },
  );

  // "-0" would otherwise reach the results as "-$0.00"
  it.each(['-5', '-0.5', '-0'])('rejects %j as negative', (text) => {
    expect(read(text)).toEqual({ value: null, error: 'Must be positive' });
  });

  it('accepts a whole number with spaces around it', () => {
    expect(read(' 12 ')).toEqual({ value: 12, error: null });
  });
});

describe('readBill', () => {
  it.each([
    ['142.55', 142.55],
    ['12.', 12],
    ['.5', 0.5],
  ])('accepts %j', (text, value) => {
    expect(readBill(text)).toEqual({ value, error: null });
  });

  it.each(['0', '0.00'])('rejects %j', (text) => {
    expect(readBill(text)).toEqual({ value: null, error: "Can't be zero" });
  });
});

describe('readTipPercent', () => {
  it.each([
    ['0', 0],
    ['12.5', 12.5],
  ])('accepts %j', (text, value) => {
    expect(readTipPercent(text)).toEqual({ value, error: null });
  });
});

describe('readPeople', () => {
  it('rejects zero people', () => {
    expect(readPeople('0')).toEqual({ value: null, error: "Can't be zero" });
  });

  it('rejects part of a person', () => {
    expect(readPeople('2.5')).toEqual({ value: null, error: 'Whole number only' });
  });
});
