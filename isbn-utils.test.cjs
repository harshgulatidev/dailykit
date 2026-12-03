'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const isbn = require('./isbn-utils.cjs');
// Synthetic arithmetic fixtures only: these do not assert ISBN assignment.
function synthetic10(body) {
  let weighted = 0;
  for (let i = 0; i < 9; i++) weighted += Number(body[i]) * (10 - i);
  const digit = (11 - weighted % 11) % 11;
  return body + (digit === 10 ? 'X' : digit);
}
test('normalisation preserves leading zeroes and terminal X', () => {
  assert.equal(isbn.normaliseISBN(' 000-000-000x '), '000000000X');
  assert.equal(isbn.normaliseISBN('978-000000000-2'), '9780000000002');
});
test('rejects malformed types, punctuation and misplaced X', () => {
  for (const value of [null, undefined, 9780000000002, {}, [], '', 'ISBN9780000000002', '+9780000000002', '9780000000002\n', '000X000000', '9770000000003']) {
    assert.equal(isbn.normaliseISBN(value), null);
    assert.equal(isbn.isValidISBN10(value), false);
    assert.equal(isbn.isValidISBN13(value), false);
  }
});
test('checksums and conversions reject corrupted input', () => {
  assert.equal(isbn.isValidISBN13('9780000000002'), true);
  assert.equal(isbn.isValidISBN13('9780000000003'), false);
  assert.equal(isbn.isbn13To10('9780000000003'), null);
  assert.equal(isbn.isbn10To13('0000000001'), null);
});
test('synthetic 10/13 conversion preserves all nine payload digits', () => {
  for (let n = 0; n < 100; n++) {
    const fixture = synthetic10(String(n * 123457).padStart(9, '0'));
    assert.equal(isbn.isValidISBN10(fixture), true);
    const thirteen = isbn.isbn10To13(fixture);
    assert.equal(isbn.isValidISBN13(thirteen), true);
    assert.equal(thirteen.slice(3, 12), fixture.slice(0, 9));
    assert.equal(isbn.isbn13To10(thirteen), fixture);
  }
});
test('979 ISBNs have no ISBN-10 conversion', () => {
  const body = '979000000000';
  const sum = [...body].reduce((s, d, i) => s + Number(d) * (i % 2 ? 3 : 1), 0);
  const fixture = body + ((10 - sum % 10) % 10);
  assert.equal(isbn.isValidISBN13(fixture), true);
  assert.equal(isbn.isbn13To10(fixture), null);
});
