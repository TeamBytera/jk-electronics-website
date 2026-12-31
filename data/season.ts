// New Year greeting: fireworks, "2027" lighting up on the home page, and a small
// wish under the header on the other pages. It shows between these two dates
// (Sri Lanka time, both included) and then disappears by itself, with no
// redeploy. To turn it off early, set `enabled` to false and redeploy.
export const NEW_YEAR = {
  enabled: true,
  firstDay: '2026-12-31',
  lastDay: '2027-01-07',
  greeting: 'Happy New Year',
  // Drawn as light tubes in components/NewYear.tsx, which has the digits 0, 2 and 7.
  year: '2027',
  wish: 'Wishing you bright, safe roads ahead',
}

/** Whether the greeting shows at this moment, wherever the visitor's device is set to. */
export function isNewYearSeason(now: Date): boolean {
  if (!NEW_YEAR.enabled) return false
  const start = Date.parse(`${NEW_YEAR.firstDay}T00:00:00+05:30`)
  const end = Date.parse(`${NEW_YEAR.lastDay}T23:59:59.999+05:30`)
  return now.getTime() >= start && now.getTime() <= end
}
