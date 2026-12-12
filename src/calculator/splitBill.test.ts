import { splitBill } from './splitBill';

describe('splitBill', () => {
  it('gives one person the whole tip and total', () => {
    const split = splitBill(50, 10, 1);

    expect(split.tipPerPerson).toBeCloseTo(5);
    expect(split.totalPerPerson).toBeCloseTo(55);
  });

  it('splits the tip and the total between several people', () => {
    const split = splitBill(142.55, 15, 5);

    expect(split.tipPerPerson).toBeCloseTo(4.2765, 4);
    expect(split.totalPerPerson).toBeCloseTo(32.7865, 4);
  });

  it('splits only the bill when the tip is 0%', () => {
    const split = splitBill(90, 0, 3);

    expect(split.tipPerPerson).toBe(0);
    expect(split.totalPerPerson).toBeCloseTo(30);
  });

  it('accepts a tip with decimals', () => {
    expect(splitBill(200, 12.5, 2).tipPerPerson).toBeCloseTo(12.5);
  });

  it('accepts a tip above 100%', () => {
    const split = splitBill(10, 150, 1);

    expect(split.tipPerPerson).toBeCloseTo(15);
    expect(split.totalPerPerson).toBeCloseTo(25);
  });
});
