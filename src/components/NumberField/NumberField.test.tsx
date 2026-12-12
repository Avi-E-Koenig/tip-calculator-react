import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NumberField } from './NumberField';

describe('NumberField', () => {
  const onChange = vi.fn();

  beforeEach(() => {
    vi.resetAllMocks();
  });

  function renderField(props: { value?: string; error?: string | null } = {}) {
    render(
      <NumberField
        id="bill"
        label="Bill"
        icon="dollar.svg"
        inputMode="decimal"
        value=""
        error={null}
        onChange={onChange}
        {...props}
      />,
    );
    return screen.getByRole('textbox', { name: 'Bill' });
  }

  it('shows its value', () => {
    expect(renderField({ value: '142.55' })).toHaveValue('142.55');
  });

  it('calls onChange with the new text', async () => {
    const user = userEvent.setup();
    const input = renderField({ value: '14' });

    await user.type(input, '2');

    expect(onChange).toHaveBeenCalledExactlyOnceWith('142');
  });

  it('is valid and has no description without an error', () => {
    const input = renderField();

    expect(input).toBeValid();
    expect(input).not.toHaveAccessibleDescription();
  });

  it('ties its error to the input', () => {
    const input = renderField({ value: '0', error: "Can't be zero" });

    expect(screen.getByText("Can't be zero")).toBeVisible();
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Can't be zero");
  });
});
