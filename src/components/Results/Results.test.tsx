import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Split } from '../../calculator/splitBill';
import { Results } from './Results';

describe('Results', () => {
  const onReset = vi.fn();

  beforeEach(() => {
    vi.resetAllMocks();
  });

  function renderResults(split: Split | null, canReset = true) {
    render(<Results split={split} canReset={canReset} onReset={onReset} />);
  }

  const amounts = () => screen.getAllByRole('definition').map((amount) => amount.textContent);

  it('shows $0.00 twice and announces nothing while there is no result', () => {
    renderResults(null);

    expect(amounts()).toEqual(['$0.00', '$0.00']);
    expect(screen.queryByText(/per person/)).not.toBeInTheDocument();
  });

  it('shows and announces the tip and the total per person', () => {
    renderResults({ tipPerPerson: 4.2765, totalPerPerson: 32.7865 });

    expect(amounts()).toEqual(['$4.28', '$32.79']);
    expect(screen.getByText('Tip $4.28 per person, total $32.79 per person')).toHaveAttribute(
      'aria-live',
      'polite',
    );
  });

  it('calls onReset when Reset is clicked', async () => {
    const user = userEvent.setup();
    renderResults(null);

    await user.click(screen.getByRole('button', { name: 'Reset' }));

    expect(onReset).toHaveBeenCalledOnce();
  });

  it('disables Reset when there is nothing to clear', async () => {
    const user = userEvent.setup();
    renderResults(null, false);

    const reset = screen.getByRole('button', { name: 'Reset' });
    expect(reset).toBeDisabled();

    await user.click(reset);
    expect(onReset).not.toHaveBeenCalled();
  });
});
