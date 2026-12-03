// SPDX-License-Identifier: MIT
'use strict';

/** Remove ASCII spaces and hyphens; return null for malformed syntax.
 * This checks shape and prefix, not the checksum. Never coerces numbers.
 */
function normaliseISBN(value) {
  if (typeof value !== 'string') return null;
  const clean = value.replace(/[ -]/g, '');
  if (/^[0-9]{9}[0-9Xx]$/.test(clean) && clean.length === 10) {
    return clean.toUpperCase();
  }
  if (/^97[89][0-9]{10}$/.test(clean) && clean.length === 13) return clean;
  return null;
}

function isValidISBN10(value) {
  const isbn = normaliseISBN(value);
  if (isbn === null || isbn.length !== 10) return false;
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += (isbn[i] === 'X' ? 10 : Number(isbn[i])) * (10 - i);
  }
  return sum % 11 === 0;
}

function checkDigit13(body) {
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(body[i]) * (i % 2 ? 3 : 1);
  return String((10 - sum % 10) % 10);
}

function isValidISBN13(value) {
  const isbn = normaliseISBN(value);
  return isbn !== null && isbn.length === 13 &&
    isbn[12] === checkDigit13(isbn.slice(0, 12));
}

function isbn10To13(value) {
  const isbn = normaliseISBN(value);
  if (!isValidISBN10(isbn)) return null;
  const body = '978' + isbn.slice(0, 9);
  return body + checkDigit13(body);
}

function isbn13To10(value) {
  const isbn = normaliseISBN(value);
  if (!isValidISBN13(isbn) || !isbn.startsWith('978')) return null;
  const body = isbn.slice(3, 12);
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(body[i]) * (10 - i);
  const digit = (11 - sum % 11) % 11;
  return body + (digit === 10 ? 'X' : String(digit));
}

module.exports = { normaliseISBN, isValidISBN10, isValidISBN13, isbn10To13, isbn13To10 };
