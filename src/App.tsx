import { useRef, useState } from 'react';
import dollarIcon from './assets/icon-dollar.svg';
import personIcon from './assets/icon-person.svg';
import logo from './assets/logo.svg';
import { readBill, readPeople, readTipPercent } from './calculator/fields';
import { splitBill } from './calculator/splitBill';
import { NumberField } from './components/NumberField/NumberField';
import { Results } from './components/Results/Results';
import { TipSelector, type Tip } from './components/TipSelector/TipSelector';
import './App.css';

const NO_TIP: Tip = { source: 'custom', text: '' };

/** Keeps only what the user typed or chose; numbers, errors and results are worked out from it. */
export function App() {
  const [bill, setBill] = useState('');
  const [tip, setTip] = useState(NO_TIP);
  const [people, setPeople] = useState('');
  const billInput = useRef<HTMLInputElement>(null);

  const billReading = readBill(bill);
  const tipReading = readTipPercent(tip.text);
  const peopleReading = readPeople(people);

  const split =
    billReading.value !== null && tipReading.value !== null && peopleReading.value !== null
      ? splitBill(billReading.value, tipReading.value, peopleReading.value)
      : null;

  const canReset = [bill, tip.text, people].some((text) => text !== '');

  function handleReset() {
    setBill('');
    setTip(NO_TIP);
    setPeople('');
    // Reset is about to be disabled, which would drop the keyboard focus
    billInput.current?.focus();
  }

  return (
    <div className="page">
      <header className="page__header">
        <h1>
          <img src={logo} alt="Splitter" width="87" height="54" />
        </h1>
      </header>

      <main className="calculator">
        <form className="calculator__form" noValidate>
          <NumberField
            id="bill"
            label="Bill"
            icon={dollarIcon}
            inputMode="decimal"
            value={bill}
            error={billReading.error}
            onChange={setBill}
            ref={billInput}
          />
          <TipSelector tip={tip} error={tipReading.error} onChange={setTip} />
          <NumberField
            id="people"
            label="Number of People"
            icon={personIcon}
            inputMode="numeric"
            value={people}
            error={peopleReading.error}
            onChange={setPeople}
          />
        </form>
        <Results split={split} canReset={canReset} onReset={handleReset} />
      </main>

      <footer className="attribution">
        <p>
          Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>.
          Coded by <a href="https://github.com/Avi-E-Koenig">Avi Koenig</a>.
        </p>
      </footer>
    </div>
  );
}
