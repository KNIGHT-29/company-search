import { test } from 'node:test'
import assert from 'node:assert/strict'

import { getHighlightParts } from '../src/lib/highlight.js'

test('highlights a matching company name', () => {
  const parts = getHighlightParts(
    'Manthan Logistics Private Limited',
    ['manthan']
  )

  assert.equal(parts[0].text, 'Manthan')
  assert.equal(parts[0].highlighted, true)
})

test('highlights partial CIN digits', () => {
  const parts = getHighlightParts(
    'U63241UP2023PTC100000',
    ['100000']
  )

  assert.equal(parts.at(-1).text, '100000')
  assert.equal(parts.at(-1).highlighted, true)
})

test('preserves text with no matching terms', () => {
  assert.deepEqual(
    getHighlightParts('Bluepeak Software', ['unknown']),
    [{
      text: 'Bluepeak Software',
      highlighted: false,
    }]
  )
})

test('handles overlapping highlight ranges', () => {
  const parts = getHighlightParts(
    'Manthan Logistics',
    ['manthan', 'manth']
  )

  assert.equal(parts[0].text, 'Manthan')
  assert.equal(parts[0].highlighted, true)
})