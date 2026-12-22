import test from 'node:test'
import assert from 'node:assert/strict'
import { newRegister } from '../src/register.js'

test('The deal is reversible and never makes an empty order payable', () => {
  const r = newRegister()
  assert.equal(r.state().total, 97000)
  r.step('book', 2)
  assert.equal(r.state().saving, 36000)
  assert.equal(r.state().total, 97000)
  r.step('book', 1)
  assert.equal(r.state().saving, 0)
  assert.equal(r.state().total, 88000)
  r.step('book', 0)
  r.step('book', 2)
  r.step('sell')
  assert.equal(r.state().sold, false)
  assert.equal(r.state().pending, 0)
})
test('Repeated checkout, reconnection and retry count each simulated receipt once', () => {
  const r = newRegister()
  for (let i = 0; i < 25; i++) {
    if (i) r.step('book', i % 3)
    const total = r.state().total
    r.step('sell')
    r.step('sell')
    r.step('book', 0)
    assert.equal(r.state().total, total)
    if (i < 24) r.step('next')
  }
  assert.equal(r.state().pending, 25)
  assert.equal(r.state().synced, 0)
  r.step('network')
  r.step('resend')
  r.step('network')
  r.step('network')
  r.step('resend')
  assert.equal(r.state().pending, 0)
  assert.equal(r.state().synced, 25)
  assert.equal(newRegister().state().synced, 0)
})
