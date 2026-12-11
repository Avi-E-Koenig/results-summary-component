# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Component breakdown](#component-breakdown)
  - [How the CSS is organised](#how-the-css-is-organised)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [Colour changes for contrast](#colour-changes-for-contrast)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A test-results card that shows an overall score and a score per category. Built in React as the first project of Frontend Mentor's JavaScript frameworks and libraries path: the whole card renders from `data.json`, and the overall score is computed from it.

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

![The card at 1440px: a violet panel with "Your Result", 76 of 100 in a circle, "Great" and a short message; beside it a white Summary panel with Reaction 80, Memory 92, Verbal 61 and Visual 72 out of 100 in tinted rows, and a Continue button](./screenshots/desktop.jpg)

<img src="./screenshots/mobile.jpg" alt="The component on a 375px phone: the violet result panel spans the top with rounded bottom corners, and the Summary rows and Continue button stack below it." width="375">

### Links

- Solution URL: [Results summary component on Frontend Mentor](https://www.frontendmentor.io/solutions/results-summary-in-react-ts-components-datajson-plain-css-aa-DG9l5NOx7y)
- Repository URL: [github.com/Avi-E-Koenig/results-summary-component](https://github.com/Avi-E-Koenig/results-summary-component)
- Live Site URL: [avi-e-koenig.github.io/results-summary-component](https://avi-e-koenig.github.io/results-summary-component/)

## My process

Colours, type presets, spacing, radii and the shadow come from the Figma file's variables. The build was pixel-compared with the Figma frames at 375px, 768px and 1440px.

### Built with

- React 19 and TypeScript (strict), scaffolded with Vite's `react-ts` template
- Plain CSS: one stylesheet imported per component, BEM class names, design tokens as custom properties
- Vitest and Testing Library (7 tests)
- oxlint, Stylelint (standard config) and Prettier
- Hanken Grotesk, self-hosted as one variable font (weights 500 to 800)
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
App                 <main>, passes data.json down
└─ ResultCard       the card and its layout; computes the average
   ├─ ResultPanel   "Your Result": score circle, rating, message
   └─ SummaryPanel  "Summary": the list and the Continue button
      └─ SummaryItem ×4   one category row (icon, name, score)
```

- **Data flows one way.** `App` imports `data.json` and hands it to `ResultCard`; nothing below it knows where the data came from, so the card would work the same with results from an API.
- **The average is a pure function** in [`src/results.ts`](./src/results.ts) (`averageScore`, rounded; 0 for an empty list), tested on its own. The design's 76 is the rounded mean of the four scores (76.25), so nothing is hardcoded.
- **`SummaryItem` gets its colour from its category**: the row adds a `summary-item--{category}` modifier, and that modifier sets two custom properties (`--accent`, `--tint`). Adding a category means adding one CSS rule, not touching the component.
- I stopped at four components. A separate `ScoreCircle` or `Button` would only ever be used once here, so they stayed as elements inside their panels.

### How the CSS is organised

- [`src/styles/global.css`](./src/styles/global.css): the `@font-face`, every design token (colours, gradients, shadow, spacing, radii), a small reset and a `.visually-hidden` utility.
- Each component imports its own stylesheet next to it (`ResultPanel/ResultPanel.css`, …), named with BEM after the component (`.result-panel__score`). Styles never reach into another component's classes, except `ResultCard` sizing its child panel on mobile.
- Mobile first. One breakpoint at 48em (768px) turns the stacked layout into the two-column card; a 48em–64em range matches Figma's tablet frame (slightly narrower result column, 200px message).

### Decisions the design left open

- **Figma shows Visual as 73; `data.json` says 72.** The data wins: it's the source the page renders from, and the average still rounds to 76.
- **Continue goes nowhere**, because the brief gives it no destination. It's a real `<button type="button">`, with the gradient on hover and on keyboard focus plus a navy focus ring.
- **Added: a hidden `<h1>` ("Results summary")**, so the visible "Your Result" and "Summary" are `<h2>`s and each panel is a labelled region.
- **"80 / 100" reads as "80 out of 100"** to screen readers: the visible "/ 100" is `aria-hidden`, with a hidden "out of 100" next to it.
- **On wide phones the summary stops at 30rem** and centres, instead of stretching edge to edge below the tablet breakpoint.

### Colour changes for contrast

Several text colours in the design are below WCAG AA (4.5:1 for normal text, 3:1 for large text). I darkened the text only; icons and row tints keep the design colours.

| Text                              | Design                     | Ratio   | Used        | Ratio |
| --------------------------------- | -------------------------- | ------- | ----------- | ----- |
| Reaction on #fff6f6               | #ff5555                    | 2.96    | #c94343     | 4.51  |
| Memory on #fffbf4                 | #ffb21e                    | 1.75    | #976a11     | 4.64  |
| Verbal on #f2fcf9                 | #00bb8f                    | 2.36    | #008364     | 4.53  |
| "/ 100" on the tints              | navy at 50%                | 2.6     | navy at 73% | 4.70+ |
| "of 100", message on the gradient | #cac9ff (52% for "of 100") | 1.9–4.5 | #d2d1ff     | 4.57+ |
| "Your Result" on the gradient top | #cac9ff                    | 2.94    | #d2d1ff     | 3.31  |

"Your Result" is large text (24px bold) from tablet up, so 3:1 applies. On mobile the design sets it at 18px bold, just under the large-text line (14pt bold ≈ 18.67px), so it's 19px there, with the line height adjusted to keep the design's spacing.

### What tripped me up

**The design's text colours fail contrast in four places**, and the obvious fix (one brighter lavender) wasn't enough: "Your Result" sits on the lightest part of the gradient. axe can't measure text over a gradient at all, so those pairs were measured on the rendered page, and the mobile heading went from 18px to 19px to count as large text instead of turning white.

**200% text pushed the page sideways at 320px.** The grid column's automatic minimum is the widest thing in it, here the score circle, so the column grew past the screen. See the last point under What I learned.

**Testing Library left the previous test's DOM behind.** Its automatic cleanup needs Vitest globals, which this setup doesn't turn on, so `getByRole` found four buttons by the fourth test. The setup file now calls `cleanup` after each test.

### What I learned

**Thinking in components is mostly about where data stops.** Once `ResultCard` takes `results` as a prop, the panels only receive what they render (a score, a list), which made every piece easy to test without the JSON file.

**Custom properties make modifiers cheap.** Each category modifier sets two variables, and the base rules are written once against them:

```css
.summary-item {
  background-color: var(--tint);
}

.summary-item__label {
  color: var(--accent);
}

.summary-item--memory {
  --accent: var(--color-yellow-text);
  --tint: var(--color-yellow-50);
}
```

**A grid column's default minimum is `min-content`.** At 320px with 200% text, the score circle's minimum width made the whole column wider than the screen. `minmax(0, 1fr)` lets the column shrink, and the circle gets `max-width: 100%`.

### Checks

- Pixel comparison with the Figma frames: 0.5% of pixels differ at 1440px, 1.1% at 768px, 2.2% at 375px (mostly the darker text and Visual's 72).
- axe-core (WCAG 2.2 A/AA): no violations at 375px and 1440px. axe can't read text on gradients, so those pairs were measured separately on the rendered page.
- A sweep in Chromium, Firefox and WebKit from 320px to 1920px, landscape phones, 200% and 400% zoom, and 200% text: no overflow.
- Keyboard: Tab reaches Continue, which shows the hover gradient and a focus ring.

### Continued development

- Derive the rating ("Great") and the percentile message from the score once there's data for them; today they're static copy from the design.
- Rebuild the card in plain HTML and CSS, then compare: what React actually earns on a static component (data-driven rows, the computed average, tests) against what it costs (a 220 KB bundle, 69 KB gzipped, and a build step) for one card.
- Keep the same component split as the path's projects get state: the next challenge (a product list with a cart) is where props alone stop being enough, and I want to see where this structure bends.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose React with plain CSS for the whole path, the component split, and darkening the text colours to pass AA. Claude imported the Figma file, read the values from it, and drafted the components, styles, tests and this README.
- Scripted checks compared the build with the Figma frames, ran axe-core, measured text contrast over the gradients, and swept screen sizes, zoom and text size in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
