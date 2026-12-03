# DailyKit ISBN utilities

Small, dependency-free CommonJS helpers for ISBN-10 and ISBN-13 syntax,
checksum validation and conversion. No network requests, dependencies,
trackers, API keys or assignment lookups.

## Installation and usage

Place `isbn-utils.cjs` and `isbn-utils.test.cjs` together in your project.
Use Node.js 18 or later to run the built-in test runner.

```js
const {
  normaliseISBN, isValidISBN10, isValidISBN13,
  isbn10To13, isbn13To10,
} = require('./isbn-utils.cjs');

function inspectISBN(input) {
  return {
    normalised: normaliseISBN(input),
    checksumValid: isValidISBN10(input) || isValidISBN13(input),
    isbn13: isbn10To13(input),
    isbn10: isbn13To10(input),
  };
}
// Pass an ISBN string supplied by your application to inspectISBN.
```

## API

| Function | Returns |
| --- | --- |
| `normaliseISBN(value)` | Canonical string or `null` for malformed syntax; does not validate checksum. |
| `isValidISBN10(value)` | Boolean: valid ISBN-10 syntax and modulo-11 checksum. |
| `isValidISBN13(value)` | Boolean: valid ISBN-13 syntax, 978/979 prefix and modulo-10 checksum. |
| `isbn10To13(value)` | Converted 978 ISBN-13 string or `null` for invalid input. |
| `isbn13To10(value)` | Converted ISBN-10 string or `null` for invalid input or any 979 prefix. |

All functions accept primitive strings only, preserving leading zeroes.
Normalisation removes ASCII spaces (U+0020) and ASCII hyphens (U+002D),
wherever they occur. It rejects other punctuation, tabs, newlines, Unicode
spaces, non-ASCII digits, and incorrect lengths. Only a terminal ISBN-10
`X` or `x` is permitted; lowercase `x` becomes uppercase `X`.
Both conversions validate the original checksum before recalculating the
new check digit. ISBN-10 uses weights 10 through 1; ISBN-13 uses alternating
weights 1 and 3. No registration-group or registrant range checks are made.

## Important limitations

Checksum validation does **not** establish that an ISBN has been issued,
that a publisher holds rights, that it identifies a particular product format
or edition, or that anyone owns copyright. A mathematically valid number
may be unassigned or unsuitable for a particular publication. Verify actual
assignment and product-format identity through authoritative ISBN records
and the relevant publisher or ISBN agency.

The tests use synthetic checksum fixtures only. They are not claimed to be
unassigned, reserved, available or owned by anyone. Do not insert any test
fixture numbers into a shop catalogue or production product records.

## Tests

```sh
node --test isbn-utils.test.cjs
```

Covers normalisation, leading zeroes, terminal X/x, both checksums,
round-trip conversions, 979 rejection for conversion, invalid prefixes,
lengths, characters, checksums and non-string input.

## Licence

MIT (SPDX: MIT), intended to use the existing DailyKit repository MIT licence.
Retain the repository's licence and copyright notices when integrating.

Project contributor link: [WebPerky](https://webperky.com/).
