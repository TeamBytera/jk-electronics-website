"use client"

import React, { useEffect, useRef, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { NEW_YEAR, isNewYearSeason } from '@/data/season'
import { startFireworks } from '@/lib/fireworks'
import { currentTheme } from '@/lib/theme'
import styles from './NewYear.module.css'

// The site is built once and served as files, so the date is checked in the
// visitor's browser, not at build time.
const noChanges = () => () => {}
const useNewYear = () =>
  useSyncExternalStore(noChanges, () => isNewYearSeason(new Date()), () => false)

// Pale sparks vanish on the light pages, so those get deeper colours.
const SPARKS = {
  dark: ['#ffd76a', '#fff3cf', '#ff4d5e', '#6fc3ff'],
  light: ['#d99100', '#e11d2e', '#1d6fd1', '#b45309'],
} as const

// Lets the page loader (PageLoader.tsx) finish fading out first.
const START_DELAY_MS = 1100

/**
 * Fireworks in the upper part of the screen: a short show on arrival, then on the
 * home page one now and then while the visitor is still at the top. None on the
 * booking page, where nothing may distract from the form.
 */
export function Fireworks() {
  const newYear = useNewYear()
  const pathname = usePathname()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const show = newYear && !/^\/book(\/|$)/.test(pathname)

  useEffect(() => {
    if (!show || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const home = pathname === '/'
    let stop: (() => void) | undefined
    const timer = setTimeout(() => {
      if (!canvasRef.current) return
      stop = startFireworks(canvasRef.current, {
        colors: SPARKS[currentTheme()],
        opening: home ? 9 : 4,
        thenEvery: home ? 5 : null,
        mayLaunch: () => window.scrollY < window.innerHeight * 0.4,
      })
    }, START_DELAY_MS)
    return () => {
      clearTimeout(timer)
      stop?.()
    }
  }, [show, pathname])

  return show ? <canvas ref={canvasRef} className={styles.fireworks} aria-hidden="true" /> : null
}

// Each digit is one light tube in a 34 x 56 box, drawn in the order it lights up.
const TUBES: Record<string, string> = {
  '0': 'M17 4 C7 4 4 11 4 18 V38 C4 45 7 52 17 52 C27 52 30 45 30 38 V18 C30 11 27 4 17 4',
  '2': 'M4 16 C4 8 9 4 17 4 C25 4 30 9 30 16 C30 23 26 27 21 32 L5 48 V52 H30',
  '7': 'M4 4 H30 V8 L13 52',
}

/** The year as car light tubes that switch on one digit after another. */
function LitYear() {
  const digits = [...NEW_YEAR.year]
  return (
    <svg className={styles.year} viewBox={`-4 -4 ${digits.length * 44 - 2} 64`} aria-hidden="true" focusable="false">
      {digits.map((digit, i) => (
        <g key={i} transform={`translate(${i * 44} 0)`} style={{ '--turn': i } as React.CSSProperties}>
          <path d={TUBES[digit]} className={styles.housing} />
          <path d={TUBES[digit]} pathLength={1} className={styles.tube} />
          <path d={TUBES[digit]} pathLength={1} className={styles.core} />
        </g>
      ))}
    </svg>
  )
}

/** The greeting above the home page headline. */
export function NewYearGreeting() {
  if (!useNewYear()) return null

  return (
    <div className={styles.greeting}>
      <LitYear />
      <p className={styles.words}>
        <strong>
          {NEW_YEAR.greeting}
          <span className="sr-only"> {NEW_YEAR.year}</span>
        </strong>
        <span>{NEW_YEAR.wish}</span>
      </p>
    </div>
  )
}

/**
 * The same wish in one line, in the empty strip under the header of every page
 * except home. `hidden` fades it out once that strip is gone: the page is
 * scrolled, or the phone menu is open.
 */
export function NewYearLine({ hidden }: { hidden: boolean }) {
  const newYear = useNewYear()
  const pathname = usePathname()
  if (!newYear || pathname === '/') return null

  return (
    <p className={`${styles.line} ${hidden ? styles.lineHidden : ''}`}>
      {NEW_YEAR.greeting} <b>{NEW_YEAR.year}</b>
    </p>
  )
}
