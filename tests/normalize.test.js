import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  normalizeName,
  getCoreName,
  normalizeCIN,
} from '../src/lib/normalize.js'

test('normalizes uppercase company names', () => {
  assert.equal(
    normalizeName('BLUEPEAK SOFTWARE'),
    'bluepeak software'
  )
})

test('expands company abbreviations', () => {
  assert.equal(
    normalizeName('Manthan Logistics Pvt. Ltd.'),
    'manthan logistics private limited'
  )
})

test('handles punctuation and extra spaces', () => {
  assert.equal(
    normalizeName('  Orchidale Steels (India)  Private Limited '),
    'orchidale steels india private limited'
  )
})

test('removes legal suffixes from core names', () => {
  assert.equal(
    getCoreName('Bluepeak Trading Private Limited'),
    'bluepeak trading'
  )

  assert.equal(
    getCoreName('Bluepeak Trading Ltd'),
    'bluepeak trading'
  )
})

test('normalizes full CIN', () => {
  assert.equal(
    normalizeCIN('u63241 up 2023 ptc 100000'),
    'U63241UP2023PTC100000'
  )
})

test('normalizes partial CIN', () => {
  assert.equal(normalizeCIN('100-000'), '100000')
})

test('handles missing and empty input', () => {
  assert.equal(normalizeName(null), '')
  assert.equal(normalizeName(''), '')
  assert.equal(getCoreName(null), '')
  assert.equal(normalizeCIN(null), '')
})