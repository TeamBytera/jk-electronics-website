"use client"

import React, { useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { isChristmasSeason } from '@/data/season'
import styles from './Christmas.module.css'

// The site is built once and served as files, so the date is checked in the
// visitor's browser, not at build time.
const noChanges = () => () => {}
const useChristmas = () =>
  useSyncExternalStore(noChanges, () => isChristmasSeason(new Date()), () => false)

// Position (% of the width), size (px), fall time and head start (s), sideways
// drift (px). Fixed values: they look random but never cause a re-render.
// Phones only show the first 16 (see the CSS).
const FLAKES = [
  [4, 7, 13, 2, 30], [31, 5, 17, 9, -24], [58, 8, 12, 5, 36], [83, 6, 15, 11, -30],
  [17, 4, 19, 14, 22], [45, 9, 11, 1, -40], [71, 5, 18, 7, 26], [94, 7, 14, 3, -34],
  [10, 9, 12, 8, 42], [38, 6, 16, 4, -20], [64, 4, 20, 16, 28], [89, 8, 13, 9, -38],
  [24, 6, 15, 12, 32], [51, 5, 18, 15, -26], [77, 9, 11, 6, 40], [98, 5, 17, 10, -22],
  [7, 5, 18, 6, -28], [28, 8, 12, 3, 34], [35, 4, 20, 18, -20], [48, 7, 14, 11, 30],
  [55, 5, 17, 13, -32], [68, 7, 13, 2, 24], [74, 4, 19, 5, -26], [86, 6, 16, 14, 36],
  [14, 6, 15, 10, -36], [21, 8, 13, 7, 26], [42, 5, 18, 2, -30], [61, 6, 15, 9, 22],
  [80, 5, 17, 17, -24], [91, 9, 12, 12, 38], [2, 5, 19, 15, 24], [66, 8, 12, 10, -34],
] as const

// Flakes this size and up are drawn as six-armed snowflakes, smaller ones as dots.
const CRYSTAL_FROM = 7

/** Falling snow over every page except booking, where nothing may sit on the form. */
export function ChristmasSnow() {
  const christmas = useChristmas()
  const pathname = usePathname()
  if (!christmas || /^\/book(\/|$)/.test(pathname)) return null

  return (
    <div className={styles.snow} aria-hidden="true">
      {FLAKES.map(([left, size, fall, headStart, drift], i) => (
        <span
          key={i}
          className={size >= CRYSTAL_FROM ? `${styles.flake} ${styles.crystal}` : styles.flake}
          style={
            {
              left: `${left}%`,
              '--size': `${size}px`,
              '--fall': `${fall}s`,
              '--head-start': `-${headStart}s`,
              '--drift': `${drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

function Reindeer({ x, lead = false }: { x: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className={lead ? styles.deerLead : styles.deer}>
        {/* Far legs, darker, then near legs */}
        <g stroke="#6d4122" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path className={styles.legBack} d="M19 51 L12 62 L4 68" />
          <path className={styles.legFront} d="M46 50 L57 57 L63 66" />
        </g>
        <path d="M9 40 Q2 35 4 30 Q11 31 15 37Z" fill="#f3e3cf" />
        <path
          d="M10 45 C9 36 18 33 29 35 C38 36 43 34 47 25 L53 17 L62 26 C58 33 57 41 53 48 C49 55 41 54 33 53 C24 53 12 56 10 45Z"
          fill="#a4683a"
        />
        <path d="M17 51 C26 47 37 49 46 52 C38 55 24 55 17 51Z" fill="#d9ab7c" />
        <g stroke="#8a5429" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path className={styles.legBack} d="M16 50 L17 62 L9 70" />
          <path className={styles.legFront} d="M49 49 L61 52 L69 60" />
        </g>
        {/* Antlers */}
        <g stroke="#e8c48c" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M55 14 C51 9 49 6 50 0 M51.5 8 C47 8 44 6 43 2 M52.5 10.5 C48 12 45 11 42 9" />
          <path d="M59 13 C59 8 60 5 63 1 M59.5 8 C63 8 66 6 67 3" />
        </g>
        {/* Head */}
        <path d="M53 17 Q46 14 44 18 Q48 22 54 21Z" fill="#8a5429" />
        <path d="M51 20 C51 13 59 11 64 15 L74 20 C78 23 76 28 71 28 L61 28 C55 28 51 26 51 20Z" fill="#b57543" />
        <path d="M68 19 L74 20 C78 23 76 28 71 28 L67 28 C65 24 66 21 68 19Z" fill="#e3bd92" />
        <circle cx="61.5" cy="18.5" r="1.7" fill="#23150c" />
        <circle className={lead ? styles.noseGlow : undefined} cx="75" cy="22" r={lead ? 3.6 : 2.5} fill={lead ? '#ff2b3d' : '#3a2316'} />
        {/* Harness */}
        <path d="M46 28 L58 36" stroke="#d3202f" strokeWidth="4" strokeLinecap="round" />
        <path d="M31 35 Q28 44 31 53" stroke="#d3202f" strokeWidth="3.4" fill="none" />
        <circle cx="55" cy="38" r="2.8" fill="#ffc83d" />
      </g>
    </g>
  )
}

/**
 * Santa and two reindeer, riding along the bottom edge of the header in the empty
 * strip above the page content. `hidden` fades them out once that strip is gone:
 * the page is scrolled, or the phone menu is open.
 */
export function SantaSleigh({ hidden }: { hidden: boolean }) {
  if (!useChristmas()) return null

  return (
    <div className={`${styles.sky} ${hidden ? styles.skyHidden : ''}`} aria-hidden="true">
      <svg className={styles.sleigh} viewBox="0 0 286 84" focusable="false">
        {/* Reins */}
        <path d="M76 42 Q110 52 143 44 M143 44 Q190 50 229 44" stroke="#c98a2b" strokeWidth="1.8" fill="none" />

        <g className={styles.sled}>
          {/* Sack of presents */}
          <rect x="9" y="19" width="13" height="14" rx="1.5" fill="#2f9e5b" transform="rotate(-12 15 26)" />
          <path d="M14 18 L17 32" stroke="#ffd966" strokeWidth="2.4" />
          <path d="M8 48 C3 34 13 25 22 26 L25 21 L31 22 L30 27 C39 31 41 42 37 50Z" fill="#8b5a2b" />
          <path d="M22 26.5 L31 27.5" stroke="#ffd966" strokeWidth="2.6" strokeLinecap="round" />

          {/* Santa */}
          <path d="M37 52 C35 38 42 30 51 31 C61 32 65 41 63 53Z" fill="#d3202f" />
          <path d="M38 47 L64 48" stroke="#23150c" strokeWidth="4" />
          <rect x="49" y="45" width="6" height="5.4" rx="1" fill="#ffc83d" />
          <g className={styles.wave}>
            <path d="M57 38 L69 27" stroke="#d3202f" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M67 29 L70 26" stroke="#fff" strokeWidth="8.5" strokeLinecap="round" />
            <circle cx="73" cy="22.5" r="4" fill="#2b3a55" />
          </g>
          <circle cx="54" cy="22" r="8.6" fill="#f6c7a2" />
          <path d="M45 21 C43 33 49 39 56 38 C63 37 64 30 62.5 24 C59 28 52 27 50 20Z" fill="#fff" />
          <path d="M55 25.5 Q59 23 62.5 25.5 Q59 28.5 55 25.500Z" fill="#f1f4f8" stroke="#cdd6e2" strokeWidth=".6" />
          <circle cx="62" cy="22.5" r="2.3" fill="#ee8f77" />
          <circle cx="58.3" cy="19.6" r="1.2" fill="#23150c" />
          <path d="M45 17 C45 6 53 3 61 14Z" fill="#d3202f" />
          <path d="M48 11 C42 7 37 10 36 16" stroke="#d3202f" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="36" cy="18" r="3.6" fill="#fff" />
          <path d="M45 17.5 L61.5 14.5" stroke="#fff" strokeWidth="5" strokeLinecap="round" />

          {/* Sleigh */}
          <path
            d="M4 38 C1 33 5 29 9 32 C12 35 9 40 14 44 C24 51 50 50 62 46 C69 43 70 37 77 36 C84 36 84 44 79 45 C78 58 70 65 58 65 L22 65 C10 65 5 52 4 38Z"
            fill="#b3121f"
          />
          <path d="M14 44 C24 51 50 50 62 46 C69 43 70 37 77 36" stroke="#ffc83d" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M16 57 Q24 51 32 57 T48 57 T64 56" stroke="#ffc83d" strokeWidth="1.8" fill="none" />
          <path d="M22 65 L20 74 M56 65 L58 74" stroke="#d99a2b" strokeWidth="3" />
          <path d="M6 72 Q8 75 13 75 L72 75 C82 75 87 69 84 64 C82 61 78 63 79 66" stroke="#ffc83d" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </g>

        <Reindeer x={114} />
        <Reindeer x={200} lead />
      </svg>
    </div>
  )
}
