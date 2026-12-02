// lib/greeting.test.js
import { greetingFor } from './greeting'

test('朝8時は「おはようございます」', () => {
  expect(greetingFor(new Date(2026, 9, 1, 8, 0))).toBe('おはようございます')
})
