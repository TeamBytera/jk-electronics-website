"use client"

import { useRef, useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addDays, longDate } from '@/lib/booking-api'

// Month calendar for picking a booking day. Dates are Sri Lanka dates
// (YYYY-MM-DD strings), so the visitor's own time zone never shifts a day.
// Days before `first` or after `last` are shown but disabled.

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const monthOf = (date: string) => date.slice(0, 7) // YYYY-MM

function shiftMonth(month: string, delta: number): string {
  const [y = 1970, m = 1] = month.split('-').map(Number)
  const d = new Date(Date.UTC(y, m - 1 + delta, 1))
  return d.toISOString().slice(0, 7)
}

/** Every cell of the month, Monday first; null = padding before day 1. */
function monthCells(month: string): (string | null)[] {
  const [y = 1970, m = 1] = month.split('-').map(Number)
  const firstWeekday = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7 // Mon = 0
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const cells: (string | null)[] = Array.from({ length: firstWeekday }, () => null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(`${month}-${String(d).padStart(2, '0')}`)
  return cells
}

export function DateCalendar({
  first,
  last,
  value,
  onChange,
  labelledBy,
  closed,
}: {
  first: string
  last: string
  value: string
  onChange: (date: string) => void
  labelledBy: string
  /** Days the shop has closed (holidays): shown but not selectable. */
  closed?: ReadonlySet<string>
}) {
  const [month, setMonth] = useState(monthOf(value))
  const grid = useRef<HTMLDivElement>(null)
  const [y = 1970, m = 1] = month.split('-').map(Number)
  const canPrev = month > monthOf(first)
  const canNext = month < monthOf(last)
  const inRange = (d: string) => d >= first && d <= last
  const isClosed = (d: string) => closed?.has(d) ?? false

  // Arrow keys move between days (and across months), like a native date picker.
  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, date: string) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    let next = addDays(date, step)
    // Skip closed days, so the arrow keys land on a day that can be picked.
    while (inRange(next) && isClosed(next)) next = addDays(next, step)
    if (!inRange(next)) return
    onChange(next)
    if (monthOf(next) !== month) setMonth(monthOf(next))
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-date="${next}"]`)?.focus())
  }

  const navButton =
    'flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-slate-950 text-slate-200 transition-colors hover:border-[#E11D2E] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10'

  return (
    <div className="mt-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button type="button" className={navButton} disabled={!canPrev} onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Previous month">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <p aria-live="polite" className="font-display text-lg uppercase tracking-wider text-white">
          {MONTHS[m - 1]} {y}
        </p>
        <button type="button" className={navButton} disabled={!canNext} onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Next month">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-1.5" aria-hidden="true">
        {WEEKDAYS.map((w) => (
          <span key={w} className="pb-1 text-center font-sans text-[0.6875rem] font-bold uppercase tracking-wider text-slate-500">
            {w}
          </span>
        ))}
      </div>
      <div ref={grid} role="radiogroup" aria-labelledby={labelledBy} className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {monthCells(month).map((d, i) => {
          if (!d) return <span key={`pad-${String(i)}`} />
          const selected = d === value
          const shut = inRange(d) && isClosed(d)
          const enabled = inRange(d) && !shut
          const isToday = d === first
          // Roving focus: only the selected day (or the first open day) is tabbable.
          const tabbable = selected || (!monthCells(month).includes(value) && d === (inRange(`${month}-01`) ? `${month}-01` : first))
          return (
            <button
              key={d}
              type="button"
              role="radio"
              data-date={d}
              aria-checked={selected}
              aria-label={`${longDate(d)}${isToday ? ', today' : ''}${shut ? ', closed' : enabled ? '' : ', not available'}`}
              disabled={!enabled}
              tabIndex={tabbable ? 0 : -1}
              onClick={() => onChange(d)}
              onKeyDown={(e) => onKeyDown(e, d)}
              className={`relative flex aspect-square min-h-10 sm:aspect-auto sm:h-14 flex-col items-center justify-center rounded-lg border font-display text-lg leading-none transition-colors sm:text-xl ${
                selected
                  ? 'border-[#E11D2E] bg-[#E11D2E] text-white shadow-[0_0_15px_rgba(225,29,46,0.4)]'
                  : enabled
                    ? 'border-white/10 bg-slate-950 text-slate-100 hover:border-white/30 hover:text-white'
                    : shut
                      ? 'cursor-not-allowed border-dashed border-white/15 text-slate-500'
                      : 'cursor-not-allowed border-transparent text-slate-700'
              }`}
            >
              {Number(d.slice(8))}
              {shut && !isToday && (
                <span className="mt-0.5 font-sans text-[0.5625rem] font-bold uppercase tracking-wider text-slate-500 ">Closed</span>
              )}
              {isToday && (
                <span className={`mt-0.5 font-sans text-[0.5625rem] font-bold uppercase tracking-wider ${selected ? 'text-white' : 'text-[#E11D2E]'}`}>
                  Today
                </span>
              )}
            </button>
          )
        })}
      </div>
      <p className="mt-3 font-sans text-xs text-slate-500">You can book up to 30 days ahead.</p>
    </div>
  )
}
