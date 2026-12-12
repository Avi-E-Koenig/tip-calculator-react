import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TipSelector, type Tip } from './TipSelector';

const NO_TIP: Tip = { source: 'custom', text: '' };

describe('TipSelector', () => {
  const onChange = vi.fn();

  beforeEach(() => {
    vi.resetAllMocks();
  });

  function renderSelector(tip: Tip = NO_TIP, error: string | null = null) {
    render(<TipSelector tip={tip} error={error} onChange={onChange} />);
  }

  const customInput = () => screen.getByRole('textbox', { name: 'Custom tip percentage' });

  it('offers the five presets and a custom tip, with nothing chosen', () => {
    renderSelector();

    expect(screen.getByRole('group', { name: 'Select Tip %' })).toBeVisible();
    const radios = screen.getAllByRole('radio');
    expect(radios.map((radio) => radio.getAttribute('value'))).toEqual([
      '5',
      '10',
      '15',
      '25',
      '50',
    ]);
    radios.forEach((radio) => expect(radio).not.toBeChecked());
    expect(customInput()).toHaveValue('');
  });

  it.each(['5', '10', '15', '25', '50'])('calls onChange when %s% is chosen', async (percent) => {
    const user = userEvent.setup();
    renderSelector();

    await user.click(screen.getByRole('radio', { name: `${percent}%` }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ source: 'preset', text: percent });
  });

  it('calls onChange with a custom tip', async () => {
    const user = userEvent.setup();
    renderSelector();

    await user.click(customInput());
    await user.paste('12.5');

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ source: 'custom', text: '12.5' });
  });

  it('checks only the chosen preset and leaves the custom field empty', () => {
    renderSelector({ source: 'preset', text: '15' });

    expect(screen.getByRole('radio', { name: '15%' })).toBeChecked();
    expect(screen.getAllByRole('radio', { checked: true })).toHaveLength(1);
    expect(customInput()).toHaveValue('');
  });

  it('checks no preset when the custom tip equals one', () => {
    renderSelector({ source: 'custom', text: '15' });

    expect(screen.queryByRole('radio', { checked: true })).not.toBeInTheDocument();
    expect(customInput()).toHaveValue('15');
  });

  it('ties its error to the custom field', () => {
    renderSelector({ source: 'custom', text: '-5' }, 'Must be positive');

    expect(screen.getByText('Must be positive')).toBeVisible();
    expect(customInput()).toBeInvalid();
    expect(customInput()).toHaveAccessibleDescription('Must be positive');
  });
});
