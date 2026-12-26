import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  MAX_QUERY_LENGTH,
  isQueryTooLong,
} from '../src/lib/query.js'

test('accepts normal queries', () => {
  assert.equal(
    isQueryTooLong('Manthan Logistics'),
    false
  )
})

test('accepts maximum permitted query length', () => {
  assert.equal(
    isQueryTooLong('a'.repeat(MAX_QUERY_LENGTH)),
    false
  )
})

test('rejects excessively long queries', () => {
  assert.equal(
    isQueryTooLong('a'.repeat(1000)),
    true
  )
})

test('handles whitespace and missing input', () => {
  assert.equal(isQueryTooLong(null), false)

  assert.equal(
    isQueryTooLong(' '.repeat(1000)),
    false
  )
})