// lib/greeting.js
export function greetingFor(date) {
  const hour = date.getHours()
  if (hour < 12) return 'おはようございます'
  if (hour < 18) return 'こんにちは'
  return 'こんばんは'
}

