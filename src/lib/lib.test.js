import assert from 'node:assert/strict'
import test from 'node:test'
import { cx } from './classNames.js'
import { formatDuration, formatPeriod } from './date.js'
import { readStorage, writeStorage } from './storage.js'

test('cx joins only truthy class names', () => {
  assert.equal(cx('card', false, undefined, 'card-active'), 'card card-active')
})

test('date helpers preserve inclusive portfolio periods', () => {
  const start = new Date(2020, 0, 1)
  const end = new Date(2021, 0, 1)

  assert.equal(formatPeriod(start, end), 'Jan 2020 – Jan 2021')
  assert.equal(formatDuration(start, end), '1 yr 1 mo')
})

test('storage helpers degrade safely when storage is unavailable', () => {
  const blockedStorage = {
    getItem() { throw new Error('blocked') },
    setItem() { throw new Error('blocked') },
  }

  assert.equal(readStorage(blockedStorage, 'theme'), null)
  assert.doesNotThrow(() => writeStorage(blockedStorage, 'theme', 'dark'))
})
