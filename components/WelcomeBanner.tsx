"use client"

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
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

const onBookingPage = () => /^\/book(\/|$)/.test(window.location.pathname)

/** Opens once per browser, on whichever page the visitor lands on first. */
export function WelcomeBanner() {
  const [open, setOpen] = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!WELCOME_BANNER.enabled || alreadySeen()) return

    let cancelled = false
    const photo = new Image()
    photo.src = WELCOME_BANNER.image
    // A photo that fails to load must not keep the banner from opening.
    const photoReady = photo.decode().catch(() => undefined)
    const loaderGone = new Promise((resolve) => setTimeout(resolve, OPEN_DELAY_MS))

    Promise.all([photoReady, loaderGone]).then(() => {
      if (cancelled) return
      markSeen()
      // Someone already on the booking page does not need the invitation.
      if (!onBookingPage()) setOpen(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup ref={popupRef} initialFocus={popupRef} className={`stay-dark ${styles.popup}`}>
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
