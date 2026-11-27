# DailyKit by WebPerky

[WebPerky](https://webperky.com/) · [Portfolio](https://webperky.com/portfolio)

Six useful, browser-local utilities built with plain HTML, CSS and JavaScript:

- Percentage of a number and percentage change
- Discount and savings calculator
- Metric and imperial length conversion
- Word, Unicode character and line counter
- JSON validation, formatting and minification
- URL component encoding and decoding

No accounts, external libraries, tracking or backend. Input stays in the page; the app does not store it. External links navigate to other websites.

## Run

Open `index.html`, or run `python -m http.server 8080` and visit `http://localhost:8080`.

## Test

With Node.js installed, run `node test.cjs`. Core functions are separated from the browser interface in `core.js`.

## Publish on GitHub Pages

In repository Settings → Pages, choose **Deploy from a branch**, **main**, **/(root)**. No build step is needed. The expected project URL is `https://harshgulatidev.github.io/dailykit/`; it is available only after Pages is enabled and deployment succeeds.

## Precision and definitions

Calculations use JavaScript floating-point numbers; display values use at most 8 decimal places. Percentage change uses the absolute original value as its denominator and rejects a zero baseline. Word count splits on whitespace, not language-aware token boundaries. Characters are Unicode code points, not grapheme clusters. JSON uses native `JSON.parse`, which can lose precision for integers outside JavaScript's safe range. URL tools use `encodeURIComponent` / `decodeURIComponent`, not form encoding (`+` is not interpreted as a space).

## Accessibility

Labelled controls, keyboard focus indicators, responsive cards and live result announcements. Copy buttons fall back to selecting the output when clipboard access is unavailable.

## About

Built by Harsh Gulati at [WebPerky](https://webperky.com/). For a business website, web app or website repair, explore the portfolio and share a focused project brief.

MIT licensed. Contributions and bug reports are welcome. Please include inputs, expected output and actual output when reporting a calculation problem.
