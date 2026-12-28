"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { CalendarCheck, CheckCircle2, Clock, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { BUSINESS, TEL_LINK, WHATSAPP_LINK } from '@/data/site'
import {
  addDays,
  BOOKING_ENABLED,
  BookingError,
  colomboToday,
  createBooking,
  getAvailability,
  getClosedDates,
  longDate,
  timeLabel,
  TURNSTILE_SITE_KEY,
  type BookingCreated,
  type BookingRequest,
  type Slot,
} from '@/lib/booking-api'
import { phoneProblem } from '@/lib/phone'
import { Turnstile } from './Turnstile'
import { CharCount } from './CharCount'
import { DateCalendar } from './DateCalendar'
import { JKSpinner } from './JKSpinner'
import { NO_VEHICLE, toVehicle, VehicleFields } from './VehicleFields'
import { VideoPicker, type PickedVideo } from './VideoPicker'
import { BookingUploads, useBookingUploads } from './BookingUploads'
import { PhotoPicker, type PickedPhoto } from './PhotoPicker'

// How far ahead the calendar opens. The API enforces the real limit
// (max_days_ahead setting, 30 by default) and marks later slots TOO_FAR.
const DAYS_AHEAD = 30

// The API has the same limits and checks them again.
const ISSUE_MIN = 5
const ISSUE_MAX = 500
const NAME_MAX = 100
const EMAIL_MAX = 254

const SLOT_NOTE: Record<Slot['status'], string> = {
  AVAILABLE: '',
  BOOKED: 'Booked',
  PAST: 'Passed',
  TOO_SOON: 'Too soon',
  TOO_FAR: 'Not open yet',
  CLOSED: 'Closed',
}

const input =
  'mt-1.5 block w-full rounded-md border border-white/10 bg-slate-950 px-3 py-3 font-sans text-base font-normal normal-case tracking-normal text-white placeholder:text-slate-500 focus:border-[#E11D2E] focus:outline-none focus:ring-1 focus:ring-[#E11D2E] aria-[invalid=true]:border-[#E11D2E]'
const label = 'block font-sans text-xs font-bold uppercase tracking-wider text-slate-400'
const fieldError = 'mt-1.5 block font-sans text-sm font-normal normal-case tracking-normal text-red-300'
const step = 'min-w-0 rounded-2xl border border-white/5 bg-slate-900 p-5 sm:p-6'
const stepTitle = 'flex items-center gap-3 font-display text-xl font-normal uppercase tracking-wider text-white'

function StepNumber({ n }: { n: number }) {
  return (
    <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E11D2E] font-display text-base text-white shadow-[0_0_15px_rgba(225,29,46,0.35)]">
      {n}
    </span>
  )
}

function Fallback({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#E11D2E]/30 bg-slate-900 p-6 text-center shadow-[0_0_30px_rgba(225,29,46,0.15)]">
      <h2 className="font-display text-2xl font-normal uppercase tracking-wider text-white">{title}</h2>
      <p className="mx-auto mt-2 max-w-md font-sans text-sm text-slate-300">{text}</p>
      <ContactButtons />
    </div>
  )
}

function ContactButtons() {
  return (
    <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
      {WHATSAPP_LINK && (
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-display text-sm font-normal uppercase tracking-widest text-slate-950 shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-transform hover:scale-[1.03]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp us
        </a>
      )}
      <a
        href={TEL_LINK}
        className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-6 py-3 font-display text-sm font-normal uppercase tracking-widest text-white transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call {BUSINESS.phoneDisplay}
      </a>
    </div>
  )
}

/** Catches what was left out before sending, so the customer sees every gap at once. */
function missing(b: Omit<BookingRequest, 'turnstileToken'>): Record<string, string> | null {
  const f: Record<string, string> = {}
  if (!b.vehicle.make) f['vehicle.make'] = "Please choose your vehicle's brand."
  if (!b.vehicle.model) f['vehicle.model'] = "Please choose your vehicle's model."
  if (b.vehicle.year === undefined) f['vehicle.year'] = 'Please choose the year, or "Not sure".'
  if (b.issue.trim().length < ISSUE_MIN) f.issue = 'Please describe the problem in a few words.'
  if (!b.name.trim()) f.name = 'Please enter your name.'
  const wrongPhone = b.phone.trim() ? phoneProblem(b.phone, true) : 'Please enter your WhatsApp number.'
  if (wrongPhone) f.phone = wrongPhone
  if (!b.whatsappConfirmed) f.whatsappConfirmed = 'Please confirm this number has WhatsApp.'
  if (!b.email.trim()) f.email = 'Please enter your email address.'
  return Object.keys(f).length > 0 ? f : null
}

export function Booking() {
  const today = useMemo(() => colomboToday(), [])
  const lastDay = useMemo(() => addDays(today, DAYS_AHEAD), [today])

  const [date, setDate] = useState(today)
  const [closedDays, setClosedDays] = useState<ReadonlySet<string>>(() => new Set())
  const [slots, setSlots] = useState<Slot[] | null>(null)
  const [slotsError, setSlotsError] = useState<string | null>(null)
  const [startTime, setStartTime] = useState('')
  const [reload, setReload] = useState(0)

  const [vehicle, setVehicle] = useState(NO_VEHICLE)
  const [issue, setIssue] = useState('')
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [video, setVideo] = useState<PickedVideo | null>(null)
  const [preparingPhotos, setPreparingPhotos] = useState(false)
  const [checkingVideo, setCheckingVideo] = useState(false)
  const preparing = preparingPhotos || checkingVideo
  const uploads = useBookingUploads()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  /** The number was typed and left, so one that is too short is now wrong. */
  const [phoneLeft, setPhoneLeft] = useState(false)
  const [hasWhatsApp, setHasWhatsApp] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [turnstileReset, setTurnstileReset] = useState(0)
  const [turnstileFailed, setTurnstileFailed] = useState(false)

  const [submitting, setSubmitting] = useState(false)
  const inFlight = useRef(false) // blocks a second click or Enter before React re-renders
  const [error, setError] = useState<BookingError | null>(null)
  const [showGaps, setShowGaps] = useState(false)
  const [done, setDone] = useState<BookingCreated | null>(null)
  const errorRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  // Holidays and other closed days, greyed out in the calendar. If today is
  // closed, start on the next open day. A failure here is harmless: closed
  // days then show their times as "Closed" instead.
  useEffect(() => {
    if (!BOOKING_ENABLED) return
    let live = true
    getClosedDates().then(
      (r) => {
        if (!live) return
        const set = new Set(r.dates)
        setClosedDays(set)
        let open = today
        while (set.has(open) && open < lastDay) open = addDays(open, 1)
        // Only move the customer if they are still on the starting day.
        setDate((d) => (d === today ? open : d))
      },
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [today, lastDay])

  useEffect(() => {
    if (!BOOKING_ENABLED) return
    let live = true
    getAvailability(date).then(
      (r) => {
        if (!live) return
        setSlots(r.slots)
        setSlotsError(null)
      },
      (e: unknown) => {
        if (!live) return
        setSlots([])
        setSlotsError(e instanceof BookingError ? e.message : 'Could not load times.')
      },
    )
    return () => {
      live = false
    }
  }, [date, reload])

  // The form is much taller than the confirmation, so bring that into view.
  useEffect(() => {
    if (!done) return
    doneRef.current?.focus({ preventScroll: true })
    doneRef.current?.scrollIntoView({ block: 'start' })
  }, [done])

  const pickDate = useCallback((d: string) => {
    setDate(d)
    setSlots(null)
    setStartTime('')
    setReload((n) => n + 1) // also refetch when the same day is picked again
  }, [])

  const retrySlots = () => {
    setSlots(null)
    setSlotsError(null)
    setReload((n) => n + 1)
  }

  const chosen = slots?.find((s) => s.start === startTime && s.available) ?? null
  const details = { date, startTime, name, email, phone, vehicle: toVehicle(vehicle), issue, whatsappConfirmed: hasWhatsApp }
  // Recalculated as the customer types, so each message goes once its gap is filled.
  const gaps = showGaps ? missing(details) : null

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (inFlight.current || !chosen || !token || preparing) return
    if (missing(details)) {
      setShowGaps(true)
      setError(null)
      requestAnimationFrame(() => errorRef.current?.focus())
      return
    }
    inFlight.current = true
    setShowGaps(false)
    setSubmitting(true)
    setError(null)
    try {
      const created = await createBooking({ ...details, turnstileToken: token })
      setDone(created)
      // The booking is safe from here on, whatever happens to the photos and video.
      if (photos.length > 0 || video) uploads.start(photos, video, created)
    } catch (err) {
      const be = err instanceof BookingError ? err : new BookingError(0, 'Something went wrong. Please try again.')
      setError(be)
      // The slot was taken or is no longer bookable: show fresh times, keep the details.
      if (be.slots) {
        setSlots(be.slots)
        setStartTime('')
      }
      requestAnimationFrame(() => errorRef.current?.focus())
    } finally {
      inFlight.current = false
      setSubmitting(false)
      setTurnstileReset((n) => n + 1) // tokens are single-use
    }
  }

  if (!BOOKING_ENABLED) {
    return <Fallback title="Online booking is not available right now" text="Message us on WhatsApp or give us a call and we'll find you a time." />
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} className="mx-auto scroll-mt-24 max-w-3xl rounded-2xl border border-[#25D366]/30 bg-slate-900 p-6 text-center outline-none sm:p-8">
        <div role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#25D366]" aria-hidden="true" />
        <h2 className="mt-3 font-display text-3xl font-normal uppercase tracking-wider text-white">Request sent</h2>
        <p className="mt-2 font-sans text-slate-300">
          {longDate(done.date)}, {timeLabel(done.start)} – {timeLabel(done.end)}
        </p>
        <p className="mt-4 font-sans text-sm text-slate-400">Your reference</p>
        <p className="font-mono text-2xl font-bold tracking-widest text-white">{done.reference}</p>
        <p className="mx-auto mt-4 max-w-md font-sans text-sm text-slate-300">
          This time is <strong className="text-white">not confirmed yet</strong>. We&apos;ll message you on WhatsApp to confirm, usually
          within shop hours. Keep your reference handy if you contact us.
        </p>
        </div>
        <BookingUploads items={uploads.items} reference={done.reference} onRetry={() => uploads.retry(done)} />
        <ContactButtons />
      </div>
    )
  }

  const fields: Record<string, string | undefined> = { ...(gaps ?? error?.fields) }
  // Checked while typing, before anything is sent.
  if (!gaps && phone.trim()) fields.phone = phoneProblem(phone, phoneLeft) ?? undefined
  const aria = (key: string, hint?: string) => ({
    'aria-invalid': fields[key] ? true : undefined,
    'aria-describedby': [fields[key] ? `${key}-error` : '', hint ?? ''].filter(Boolean).join(' ') || undefined,
  })
  const errText = (key: string) =>
    fields[key] ? (
      <span id={`${key}-error`} className={fieldError}>
        {fields[key]}
      </span>
    ) : null

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={submitting} className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-6">
      {/* Left column on large screens: when, and which vehicle. Right column: the problem, who, then send. Each column stacks on its own, and the last card in each grows so both columns end on the same line. */}
      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
      {/* Step 1: date */}
      <section className={step} aria-labelledby="step-date">
        <h2 id="step-date" className={stepTitle}>
          <StepNumber n={1} /> Pick a day
        </h2>
        <DateCalendar first={today} last={lastDay} value={date} onChange={pickDate} labelledBy="step-date" closed={closedDays} />
      </section>

      {/* Step 2: time */}
      <section className={step} aria-labelledby="step-time">
        <h2 id="step-time" className={stepTitle}>
          <StepNumber n={2} /> Pick a time
        </h2>
        <p className="mt-2 font-sans text-sm text-slate-400">
          {longDate(date)} · each visit is 1½ hours · book at least 2 hours ahead
        </p>
        <div aria-live="polite" className="mt-4">
          {slots === null ? (
            <p className="flex flex-col items-center gap-3 py-6 font-sans text-sm text-slate-400">
              <JKSpinner size="md" label={null} /> Loading times…
            </p>
          ) : slotsError ? (
            <div className="font-sans text-sm text-red-300">
              {slotsError}{' '}
              <button type="button" onClick={retrySlots} className="font-semibold text-white underline underline-offset-2">
                Try again
              </button>
            </div>
          ) : slots.length === 0 ? (
            <p className="font-sans text-sm text-slate-400">We&apos;re closed this day. Please pick another day.</p>
          ) : (
            <div role="radiogroup" aria-labelledby="step-time" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {slots.map((s) => {
                const active = s.start === startTime
                return (
                  <button
                    key={s.start}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={!s.available}
                    aria-label={`${timeLabel(s.start)} to ${timeLabel(s.end)}${s.available ? "" : `, ${SLOT_NOTE[s.status].toLowerCase()}`}`}
                    onClick={() => setStartTime(s.start)}
                    className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left font-sans transition-colors disabled:cursor-not-allowed ${
                      active
                        ? 'border-[#E11D2E] bg-[#E11D2E]/15 text-white ring-1 ring-[#E11D2E]'
                        : s.available
                          ? 'border-white/10 bg-slate-950 text-white hover:border-white/30'
                          : 'border-white/5 bg-slate-950/50 text-slate-500'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 text-sm font-semibold">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {timeLabel(s.start)}
                    </span>
                    <span className="text-xs">
                      {s.available ? `until ${timeLabel(s.end)}` : <span className={s.status === 'BOOKED' ? 'line-through' : ''}>{SLOT_NOTE[s.status]}</span>}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Step 3: vehicle */}
      <section className={`${step} lg:flex-1`} aria-labelledby="step-vehicle">
        <h2 id="step-vehicle" className={stepTitle}>
          <StepNumber n={3} /> Your vehicle
        </h2>
        <VehicleFields
          value={vehicle}
          onChange={setVehicle}
          latestYear={Number(today.slice(0, 4)) + 1}
          labelClass={label}
          inputClass={input}
          aria={aria}
          errText={errText}
        />
      </section>
      </div>

      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
      {/* Step 4: the problem */}
      <section className={step} aria-labelledby="step-issue">
        <h2 id="step-issue" className={stepTitle}>
          <StepNumber n={4} /> What&apos;s the problem?
        </h2>
        <div className="mt-4 grid gap-4">
          <div>
            <label className={label}>
              Describe it
              <textarea
                required
                rows={4}
                maxLength={ISSUE_MAX}
                placeholder="For example: the left headlight does not turn on"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                className={`${input} resize-y`}
                {...aria('issue', 'issue-count')}
              />
            </label>
            <CharCount id="issue-count" length={issue.length} max={ISSUE_MAX} />
            {errText('issue')}
          </div>
          <PhotoPicker photos={photos} onChange={setPhotos} onBusy={setPreparingPhotos} disabled={submitting} />
          <VideoPicker video={video} onChange={setVideo} onBusy={setCheckingVideo} disabled={submitting} />
          <p className="font-sans text-xs leading-relaxed text-slate-400">
            Photos and videos are seen only by the shop and deleted after 120 days. Please avoid showing faces or documents.
          </p>
        </div>
      </section>

      {/* Step 5: details */}
      <section className={step} aria-labelledby="step-details">
        <h2 id="step-details" className={stepTitle}>
          <StepNumber n={5} /> Your details
        </h2>
        <div className="mt-4 grid gap-4">
          <label className={label}>
            Name
            <input required autoComplete="name" maxLength={NAME_MAX} value={name} onChange={(e) => setName(e.target.value)} className={input} {...aria('name', 'name-count')} />
            <CharCount id="name-count" length={name.length} max={NAME_MAX} />
            {errText('name')}
          </label>
          <label className={label}>
            WhatsApp number
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="07X XXX XXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => setPhoneLeft(phone.trim() !== '')}
              className={input}
              {...aria('phone')}
            />
            {errText('phone')}
          </label>
          <label className="flex items-start gap-3 font-sans text-sm text-slate-200">
            <input
              type="checkbox"
              required
              checked={hasWhatsApp}
              onChange={(e) => setHasWhatsApp(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#E11D2E]"
              {...aria('whatsappConfirmed')}
            />
            <span>
              This number has WhatsApp. We confirm bookings there.
              {errText('whatsappConfirmed')}
            </span>
          </label>
          <label className={label}>
            Email
            <input
              required
              type="email"
              autoComplete="email"
              maxLength={EMAIL_MAX}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
              {...aria('email', 'email-count')}
            />
            <CharCount id="email-count" length={email.length} max={EMAIL_MAX} quiet />
            {errText('email')}
          </label>
          <p className="flex gap-2 font-sans text-xs leading-relaxed text-slate-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            We use these details only to arrange your visit. Your number and email are stored encrypted and never shared.
          </p>
        </div>
      </section>

      {/* Submit */}
      <section className={`${step} lg:flex lg:flex-1 lg:flex-col lg:justify-center`} aria-label="Send request">
        {chosen ? (
          <p className="flex items-center gap-2 font-sans text-sm text-slate-200">
            <CalendarCheck className="h-4 w-4 text-[#E11D2E]" aria-hidden="true" />
            {longDate(date)}, {timeLabel(chosen.start)} – {timeLabel(chosen.end)}
          </p>
        ) : (
          <p className="font-sans text-sm text-slate-400">Pick a day and a time above.</p>
        )}

        <div className="mt-4">
          <Turnstile siteKey={TURNSTILE_SITE_KEY} resetKey={turnstileReset} onToken={setToken} onError={() => setTurnstileFailed(true)} />
          {turnstileFailed && !token && (
            <p className="mt-2 font-sans text-sm text-amber-300">The security check didn&apos;t load. Refresh the page, or contact us on WhatsApp.</p>
          )}
        </div>

        {gaps ? (
          <div ref={errorRef} tabIndex={-1} role="alert" className="mt-4 rounded-xl border border-[#E11D2E]/40 bg-[#E11D2E]/10 p-3 font-sans text-sm text-red-100 outline-none">
            Please check the highlighted fields above.
          </div>
        ) : error ? (
          <div ref={errorRef} tabIndex={-1} role="alert" className="mt-4 rounded-xl border border-[#E11D2E]/40 bg-[#E11D2E]/10 p-3 font-sans text-sm text-red-100 outline-none">
            {error.reason === 'SLOT_TAKEN'
              ? 'Sorry, that time was just taken. Your details are kept: please pick another time above.'
              : error.message}
            {error.status === 0 || error.status >= 500 ? (
              <span>
                {' '}
                You can also{' '}
                {WHATSAPP_LINK && (
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-2">
                    WhatsApp us
                  </a>
                )}
                {WHATSAPP_LINK ? ' or ' : ''}
                <a href={TEL_LINK} className="font-semibold text-white underline underline-offset-2">
                  call {BUSINESS.phoneDisplay}
                </a>
                .
              </span>
            ) : null}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting || preparing || !chosen || !token}
          className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#E11D2E] px-6 py-4 font-display text-base font-normal uppercase tracking-widest text-white shadow-[0_0_20px_rgba(225,29,46,0.35)] transition-all enabled:hover:scale-[1.01] enabled:hover:bg-[#b81422] disabled:cursor-not-allowed disabled:shadow-none ${
            submitting ? 'disabled:opacity-90' : 'disabled:opacity-40'
          }`}
        >
          {submitting ? (
            <>
              <JKSpinner size="sm" label={null} /> Processing…
            </>
          ) : (
            'Request this time'
          )}
        </button>
        <span role="status" className="sr-only">
          {submitting ? 'Processing your request' : ''}
        </span>
        <p className="mt-3 text-center font-sans text-xs text-slate-500">
          Prefer to talk?{' '}
          <Link href="/contact" className="text-slate-300 underline underline-offset-2 hover:text-white">
            Contact us
          </Link>
        </p>
      </section>
      </div>
    </form>
  )
}

