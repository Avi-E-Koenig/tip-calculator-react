export interface Split {
  tipPerPerson: number;
  totalPerPerson: number;
}

export function splitBill(bill: number, tipPercent: number, people: number): Split {
  const tip = (bill * tipPercent) / 100;

  return { tipPerPerson: tip / people, totalPerPerson: (bill + tip) / people };
}
