// lib/greeting.test.js
import { greetingFor } from './greeting'

test('日本時間の朝8時は「おはようございます」', () => {
  expect(greetingFor(new Date('2026-10-01T08:00:00+09:00'))).toBe('おはようございます')
})
