# Frontend Mentor - Tip calculator app solution

This is a solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Component breakdown](#component-breakdown)
  - [How it is tested](#how-it-is-tested)
  - [Where I changed the design](#where-i-changed-the-design)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A tip calculator that splits a bill, tip included, between any number of people and updates as you type. Built test-first in React as the first project of Frontend Mentor's front-end testing path. I had already built this challenge [in vanilla TypeScript](https://github.com/Avi-E-Koenig/tip-calculator-app) without any tests; this version starts from the tests.

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Calculate the correct tip and total cost of the bill per person

### Screenshot

![The calculator at 1440px: a bill of 142.55, the 15% tip selected and 5 people on the left; on the right a dark green panel with a tip of $4.28 and a total of $32.79 per person](./screenshots/desktop.jpg)

<img src="./screenshots/mobile.jpg" alt="The calculator on a 375px phone with a custom tip of 40 and 0 people: the people field has an orange border and the message 'Can't be zero', and both results read $0.00" width="375">

### Links

- Solution URL: [My solution on Frontend Mentor](https://www.frontendmentor.io/solutions/tip-calculator-in-react-built-test-first-with-vitest-88-tests-ECDRA1WrFt)
- Repository URL: [github.com/Avi-E-Koenig/tip-calculator-react](https://github.com/Avi-E-Koenig/tip-calculator-react)
- Live Site URL: [avi-e-koenig.github.io/tip-calculator-react](https://avi-e-koenig.github.io/tip-calculator-react/)

## My process

### Built with

- React 19 and TypeScript (strict), built with Vite
- Vitest, Testing Library, user-event and jsdom
- Plain CSS: one stylesheet per component, BEM class names, design tokens as custom properties
- oxlint, Stylelint and Prettier
- Space Mono, self-hosted
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

```bash
npm ci
npm run dev      # Vite dev server
npm test         # Vitest
npm run build    # tsc -b, then vite build into dist/
```

### Component breakdown

```text
App                  what the user typed or chose (useState)
├─ NumberField ×2    bill and people: label, icon, input, error
├─ TipSelector       five preset tips and a custom one
└─ Results           the two amounts, the spoken result, Reset
```

The calculation lives in pure functions, outside the components:

- [`splitBill.ts`](./src/calculator/splitBill.ts): the tip and total per person
- [`fields.ts`](./src/calculator/fields.ts): what a field's text means, either a number, an error or not filled in yet
- [`formatCurrency.ts`](./src/calculator/formatCurrency.ts): the dollar amounts

`App` stores only the text of the fields and the chosen tip. Numbers, errors and results are worked out from them on every render, so nothing can get out of step.

### How it is tested

There are 88 tests. I wrote each unit's tests before its code and watched them fail first.

| What                        | How                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The three pure functions    | Input and expected output only, with `it.each` tables for accepted and rejected text                                                                          |
| The three components        | Rendered alone with props. Callbacks are `vi.fn()`, so a test checks what the component asks for, not what the app does with it                               |
| `App`                       | The real components and functions together, used like a person would: type, click, read the result                                                            |
| The line to the calculation | One `App` test replaces `splitBill` with `vi.spyOn` and checks that the three numbers arrive in the right order and that whatever comes back is what is shown |

**Why only one test replaces a function.** A test with every dependency mocked can pass while the app is broken. I mock where a unit ends (its callbacks, and once the calculation), and let the other `App` tests run the real code.

**Elements are found by role and label**, as a screen reader would find them. A missing label breaks a test.

**The tests are tested too.** I broke the code on purpose in 17 places, such as swapped arguments, a missing focus call or a wrong rounding, and each one made at least one test fail.

### Where I changed the design

Some of the design's colours are too faint to meet WCAG 2.2 AA, so I changed these and kept the rest:

| What                     | Design                          | Changed to                                                                |
| ------------------------ | ------------------------------- | ------------------------------------------------------------------------- |
| Error text               | `#e17052` on white, 3.16:1      | `#b65b42`, 4.60:1 (the orange border stays)                               |
| "/ person"               | `#7f9d9f` on dark green, 3.61:1 | `#96afb0`, 4.52:1                                                         |
| The "0" in empty fields  | `#9ebbbd`, 1.92:1               | `#627475`, 4.62:1                                                         |
| The focused input's edge | green border, 2.10:1            | the same border with a dark green ring around it, so focus is easy to see |

The disabled Reset button keeps its low contrast. WCAG exempts disabled controls.

### Decisions the design left open

- **Rounding.** The design cuts the tip down ($4.2765 shows as $4.27) but rounds the total ($32.7865 shows as $32.79). I round both, so this build shows **$4.28**.
- **An empty field is not an error**, it only means there is no result yet. Letters, negative numbers, a bill of 0 and 2.5 people each get their own message. A tip of 0% is fine.
- **A wrong custom tip** shows its message beside "Select Tip %", in the same place as the other fields. The design has no example of it.
- **A preset and a custom tip replace each other.** They share one value in the state, so both can't be set.
- **Reset** is enabled by any input, valid or not, and moves the focus to the bill, because the button disables itself.

### What tripped me up

**Number inputs hide what was typed.** With `type="number"`, Firefox shows letters but reports an empty value. React then has nothing to clear: Reset sets an empty string on a field that already says it is empty, and the letters stay. The fields are text inputs with `inputmode="decimal"` instead. Phones still show the number keypad, and one tested function decides what counts as a number.

**"-0" as a tip.** While listing cases for `fields.test.ts` I noticed that -0 is not smaller than 0, so a tip of "-0" would have passed my check and shown "-$0.00". The test came first, and now the minus sign itself is what makes a number negative.

**A `<legend>` doesn't take part in flex or grid.** I needed the tip's error on the same line as "Select Tip %". Floating the legend turns it into a normal box, and long errors wrap around it.

### What I learned

**Writing the test first shapes the code.** The tests for the fields were easiest to write as "this text gives this value or this error", and that became the return type:

```ts
export interface Reading {
  value: number | null;
  error: string | null;
}
```

**One value is better than two that must agree.** My first version of this app kept the presets and the custom tip separately and cleared one when the other changed. Here the tip is a single `{ source, text }`, so there is nothing to keep in step and less to test.

**`user.paste` helps with controlled inputs.** In a component test the parent is a `vi.fn()`, so the value never updates and typing "12.5" arrives as four separate characters. Pasting sends it in one change.

### Checks

- Pixel comparison with the Figma frames at 375px, 768px and 1440px, empty, filled in and with an error.
- The whole task with the keyboard alone in Chromium, Firefox and WebKit: Tab, Space and arrow keys, Enter.
- Widths from 320px to 1920px and a landscape phone, at normal and 200% text size, with errors and with very large amounts: no overflow.
- axe-core (WCAG 2.2 A/AA): no violations when empty, filled in or showing errors.
- A scripted run with the Orca screen reader. It reads the result as one sentence. It says an error twice, once as a change and once as the field's description; I kept both because screen readers differ in which one they support.

### Continued development

- Move on to integration and end-to-end tests in the next projects of the path, with the browser checks inside the repository.
- Let people choose their currency.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose to rebuild the app test-first in React, the component split, where to mock, and to bring the colours up to AA. Claude wrote the tests, then the code and styles, and drafted this README.
- Scripted checks compared the screens with the Figma frames, broke the code to test the tests, and ran the browser, axe-core and screen reader passes.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
