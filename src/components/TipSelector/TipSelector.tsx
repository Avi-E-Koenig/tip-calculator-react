import './TipSelector.css';

const PRESETS = ['5', '10', '15', '25', '50'];

/** One value for both ways to choose a tip, so a preset and a custom tip can't both be set. */
export interface Tip {
  source: 'preset' | 'custom';
  text: string;
}

interface TipSelectorProps {
  tip: Tip;
  error: string | null;
  onChange: (tip: Tip) => void;
}

/** The presets are radio buttons: arrow keys and "15%, 3 of 5" come from the browser. */
export function TipSelector({ tip, error, onChange }: TipSelectorProps) {
  return (
    <fieldset className="tip-selector">
      <legend className="tip-selector__legend">Select Tip %</legend>
      <p className="tip-selector__error" id="custom-tip-error" aria-live="polite">
        {error}
      </p>
      <div className="tip-selector__options">
        {PRESETS.map((percent) => (
          <label key={percent} className="tip-selector__preset">
            <input
              className="tip-selector__radio"
              type="radio"
              name="tip"
              value={percent}
              checked={tip.source === 'preset' && tip.text === percent}
              onChange={() => onChange({ source: 'preset', text: percent })}
            />
            {percent}%
          </label>
        ))}
        <input
          className="tip-selector__custom"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="Custom"
          maxLength={5}
          aria-label="Custom tip percentage"
          aria-invalid={error !== null}
          aria-describedby="custom-tip-error"
          value={tip.source === 'custom' ? tip.text : ''}
          onChange={(event) => onChange({ source: 'custom', text: event.target.value })}
        />
      </div>
    </fieldset>
  );
}
