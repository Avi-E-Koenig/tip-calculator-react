import { render, screen } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { App } from './App';
import * as calculator from './calculator/splitBill';

const bill = () => screen.getByRole('textbox', { name: 'Bill' });
const people = () => screen.getByRole('textbox', { name: 'Number of People' });
const customTip = () => screen.getByRole('textbox', { name: 'Custom tip percentage' });
const preset = (name: string) => screen.getByRole('radio', { name });
const amounts = () => screen.getAllByRole('definition').map((amount) => amount.textContent);

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return user;
}

describe('App', () => {
  // The one test that replaces a dependency must not affect the others
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('starts empty, without errors', () => {
    setup();

    expect(bill()).toHaveValue('');
    expect(people()).toHaveValue('');
    expect(amounts()).toEqual(['$0.00', '$0.00']);
    [bill(), customTip(), people()].forEach((input) => expect(input).toBeValid());
  });

  it('splits the bill with a preset tip', async () => {
    const user = setup();

    await user.type(bill(), '142.55');
    await user.click(preset('15%'));
    await user.type(people(), '5');

    expect(amounts()).toEqual(['$4.28', '$32.79']);
  });

  it('splits the bill with a custom tip', async () => {
    const user = setup();

    await user.type(bill(), '200');
    await user.type(customTip(), '12.5');
    await user.type(people(), '2');

    expect(amounts()).toEqual(['$12.50', '$112.50']);
  });

  it('passes the three numbers to splitBill and shows what it returns', async () => {
    const splitBill = vi
      .spyOn(calculator, 'splitBill')
      .mockReturnValue({ tipPerPerson: 1, totalPerPerson: 2 });
    const user = setup();

    await user.type(bill(), '80');
    await user.click(preset('25%'));
    expect(splitBill).not.toHaveBeenCalled();

    await user.type(people(), '4');
    expect(splitBill).toHaveBeenLastCalledWith(80, 25, 4);
    expect(amounts()).toEqual(['$1.00', '$2.00']);
  });

  it('keeps only the last choice between a preset and a custom tip', async () => {
    const user = setup();

    await user.click(preset('10%'));
    await user.type(customTip(), '7');
    expect(preset('10%')).not.toBeChecked();

    await user.click(preset('50%'));
    expect(customTip()).toHaveValue('');
    expect(preset('50%')).toBeChecked();
  });

  it.each([
    { field: 'bill', input: bill, text: '0', error: "Can't be zero" },
    { field: 'custom tip', input: customTip, text: '-5', error: 'Must be positive' },
    { field: 'people', input: people, text: '0', error: "Can't be zero" },
  ])('shows an error on $field and no result', async ({ input, text, error }) => {
    const user = setup();
    await user.type(bill(), '100');
    await user.type(customTip(), '10');
    await user.type(people(), '4');
    expect(amounts()).toEqual(['$2.50', '$27.50']);

    await user.clear(input());
    await user.type(input(), text);

    expect(input()).toHaveAccessibleDescription(error);
    expect(amounts()).toEqual(['$0.00', '$0.00']);
  });

  it('clears the error once the value is fixed', async () => {
    const user = setup();

    await user.type(people(), '0');
    expect(people()).toBeInvalid();

    await user.clear(people());
    await user.type(people(), '3');
    expect(people()).toBeValid();
    expect(people()).not.toHaveAccessibleDescription();
  });

  describe('Reset', () => {
    const reset = () => screen.getByRole('button', { name: 'Reset' });

    it('is disabled until something is entered', async () => {
      const user = setup();
      expect(reset()).toBeDisabled();

      await user.type(people(), '4');
      expect(reset()).toBeEnabled();

      await user.clear(people());
      expect(reset()).toBeDisabled();
    });

    it.each([
      { choice: 'a preset tip', choose: (user: UserEvent) => user.click(preset('5%')) },
      { choice: 'an invalid bill', choose: (user: UserEvent) => user.type(bill(), 'abc') },
    ])('is enabled by $choice alone', async ({ choose }) => {
      const user = setup();

      await choose(user);

      expect(reset()).toBeEnabled();
    });

    it('clears every field and moves the focus to the bill', async () => {
      const user = setup();
      await user.type(bill(), '142.55');
      await user.click(preset('15%'));
      await user.type(people(), '5');

      await user.click(reset());

      expect(bill()).toHaveValue('');
      expect(preset('15%')).not.toBeChecked();
      expect(people()).toHaveValue('');
      expect(amounts()).toEqual(['$0.00', '$0.00']);
      expect(reset()).toBeDisabled();
      expect(bill()).toHaveFocus();
    });

    it('clears errors and a custom tip', async () => {
      const user = setup();
      await user.type(bill(), 'abc');
      await user.type(customTip(), '-1');

      await user.click(reset());

      [bill(), customTip()].forEach((input) => {
        expect(input).toHaveValue('');
        expect(input).toBeValid();
      });
    });
  });
});
