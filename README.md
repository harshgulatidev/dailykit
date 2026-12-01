# DailyKit by WebPerky

[WebPerky](https://webperky.com/) · [Portfolio](https://webperky.com/portfolio)

Seven useful, browser-local utilities built with plain HTML, CSS and JavaScript:

- Percentage of a number and percentage change
- Discount and savings calculator
- Metric and imperial length conversion
- Word, Unicode character and line counter
- JSON validation, formatting and minification
- URL component encoding and decoding
- UTM campaign link builder that preserves existing query values and page anchors

No accounts, external libraries, tracking or backend. Input stays in the page; the app does not store it. External links navigate to other websites.

## Build a campaign link

Use [the live UTM builder](https://harshgulatidev.github.io/dailykit/#utm) to label a newsletter, social post or profile link. Enter an HTTP(S) destination, source, medium and campaign. Term and content are optional. Existing campaign tags require explicit replacement, so copying a previously tagged link does not silently mix campaigns. Changing an input clears the old result.

The builder runs locally, makes no network calls and does not measure clicks. Your destination analytics setup determines reporting. Keep personal details and secrets out of public URL tags.

Core JavaScript usage:

```js
const dailykit = require("./core.js");
const link = dailykit.campaignLink(
  "https://example.com/pricing?plan=starter#contact",
  { source: "linkedin", medium: "social", campaign: "winter_launch" }
);
```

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

[LinkedIn](https://www.linkedin.com/in/harshgulati-delhi/) · [WebPerky Instagram](https://www.instagram.com/webperky/) · [Facebook](https://www.facebook.com/profile.php?id=61596909754346)

Based in Delhi, India.

MIT licensed. Contributions and bug reports are welcome. Please include inputs, expected output and actual output when reporting a calculation problem.
