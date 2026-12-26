import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  formatCapital,
  formatDate,
} from '../src/lib/format.js'

test('formats capital in lakhs and crores', () => {
  assert.equal(formatCapital(200000), '₹2 L')
  assert.equal(formatCapital(1500000), '₹15 L')
  assert.equal(formatCapital(14200000), '₹1.42 Cr')
  assert.equal(formatCapital(49900000), '₹4.99 Cr')
})

test('formats capital below one lakh', () => {
  assert.equal(formatCapital(50000), '₹50,000')
})

test('handles invalid capital values', () => {
  assert.equal(formatCapital(null), '—')
  assert.equal(formatCapital(-1), '—')
})

test('formats dates and handles invalid dates', () => {
  assert.equal(formatDate('1997-10-23'), '23 Oct 1997')
  assert.equal(formatDate(null), '—')
  assert.equal(formatDate('invalid'), '—')
})