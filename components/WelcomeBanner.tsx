"use client"

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dialog } from '@base-ui/react/dialog'
import { CalendarCheck, X } from 'lucide-react'
import { HOURS } from '@/data/site'
import { WELCOME_BANNER } from '@/data/welcome'
import styles from './WelcomeBanner.module.css'

const SEEN_KEY = 'jk-welcome-seen'
// Lets the page loader (PageLoader.tsx) finish fading out first.
const OPEN_DELAY_MS = 1300

function alreadySeen(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === WELCOME_BANNER.version
  } catch {
    return false // storage blocked: show it, it can still be closed
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, WELCOME_BANNER.version)
  } catch {
    // storage blocked: it opens again on the next full page load
  }
}

const isBookingPage = (path: string) => /^\/book(\/|$)/.test(path)

// Room for the pop-up: computers and tablets, not phones (either way up).
const ROOMY = '(min-width: 48rem) and (min-height: 36rem)'
const isRoomy = () => window.matchMedia(ROOMY).matches
function onRoomyChange(callback: () => void) {
  const query = window.matchMedia(ROOMY)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

/** Opens once per browser, on whichever page the visitor lands on first. */
export function WelcomeBanner() {
  const [open, setOpen] = useState(false)
  const roomy = useSyncExternalStore(onRoomyChange, isRoomy, () => false)
  const pathname = usePathname()
  const popupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!WELCOME_BANNER.enabled || alreadySeen()) return

    let cancelled = false
    const photo = new Image()
    photo.src = isRoomy() ? WELCOME_BANNER.image : WELCOME_BANNER.barImage
    // A photo that fails to load must not keep the banner from opening.
    const photoReady = photo.decode().catch(() => undefined)
    const loaderGone = new Promise((resolve) => setTimeout(resolve, OPEN_DELAY_MS))

    Promise.all([photoReady, loaderGone]).then(() => {
      if (cancelled) return
      markSeen()
      // Someone already on the booking page does not need the invitation.
      if (!isBookingPage(window.location.pathname)) setOpen(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (!roomy) {
    if (!open || isBookingPage(pathname)) return null
    return (
      <aside className={styles.bar} aria-label={WELCOME_BANNER.title}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={WELCOME_BANNER.barImage} alt="" className={styles.barPhoto} />
        <p className={styles.barText}>{WELCOME_BANNER.barMessage}</p>
        <Link href="/book" onClick={() => setOpen(false)} className={styles.barBook}>
          {WELCOME_BANNER.bookLabel}
        </Link>
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className={styles.barClose}>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </aside>
    )
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup ref={popupRef} initialFocus={popupRef} className={styles.popup}>
          <div className={styles.photo} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={WELCOME_BANNER.image} alt="" />
            <span className={styles.flare} />
          </div>
          <span className={styles.beam} aria-hidden="true" />

          <div className={styles.content}>
            <Dialog.Title className={styles.title}>{WELCOME_BANNER.title}</Dialog.Title>
            <Dialog.Description className={styles.message}>{WELCOME_BANNER.message}</Dialog.Description>

            <dl className={styles.hours}>
              {HOURS.map((h) => (
                <div key={h.day}>
                  <dt>{h.day}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.actions}>
              <Link href="/book" onClick={() => setOpen(false)} className={styles.book}>
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                {WELCOME_BANNER.bookLabel}
              </Link>
              <Dialog.Close className={styles.dismiss}>{WELCOME_BANNER.dismissLabel}</Dialog.Close>
            </div>
          </div>

          <Dialog.Close aria-label="Close" className={styles.close}>
            <X className="h-5 w-5" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
