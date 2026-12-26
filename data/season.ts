// Christmas decorations: falling snow, and Santa's sleigh crossing the header.
// They show between these two dates (Sri Lanka time, both included) and then
// disappear by themselves, with no redeploy. To turn them off early, set
// `enabled` to false and redeploy. For next year, change the dates.
export const CHRISTMAS = {
  enabled: true,
  firstDay: '2026-12-01',
  lastDay: '2027-01-06',
}

/** Whether the decorations show at this moment, wherever the visitor's device is set to. */
export function isChristmasSeason(now: Date): boolean {
  if (!CHRISTMAS.enabled) return false
  const start = Date.parse(`${CHRISTMAS.firstDay}T00:00:00+05:30`)
  const end = Date.parse(`${CHRISTMAS.lastDay}T23:59:59.999+05:30`)
  return now.getTime() >= start && now.getTime() <= end
}
