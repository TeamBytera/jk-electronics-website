// Calls the JK Electronics booking API (repo jk-electronics-api).
// NEXT_PUBLIC_* values are built into the page: never put secrets here.
export const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '')
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''
export const BOOKING_ENABLED = API_BASE !== '' && TURNSTILE_SITE_KEY !== ''

export type SlotStatus = 'AVAILABLE' | 'PAST' | 'TOO_SOON' | 'TOO_FAR' | 'BOOKED' | 'CLOSED'
export type Slot = { start: string; end: string; available: boolean; status: SlotStatus }

export type BookingRequest = {
  date: string
  startTime: string
  name: string
  email: string
  phone: string
  /** year: null means "Not sure"; undefined (not answered) is refused. */
  vehicle: { make: string; model: string; year: number | null | undefined }
  issue: string
  whatsappConfirmed: boolean
  turnstileToken: string
}

export type BookingCreated = { reference: string; status: 'PENDING'; date: string; start: string; end: string
  /** Lets this browser add photos for 30 minutes. */
  upload?: { token: string; expiresAt: string }
}

export class BookingError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly reason?: string,
    readonly fields?: Record<string, string>,
    readonly slots?: Slot[],
  ) {
    super(message)
    this.name = 'BookingError'
  }
}

type ErrorJson = {
  error?: { message?: string; details?: { reason?: string; fields?: Record<string, string>; slots?: Slot[] } }
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, cache: 'no-store' })
  } catch {
    throw new BookingError(0, "We couldn't reach the booking system. Check your connection and try again.")
  }
  if (res.ok) return (await res.json()) as T
  throw toError(res.status, await res.text().catch(() => ''))
}

function toError(status: number, text: string): BookingError {
  let body: ErrorJson = {}
  try {
    body = JSON.parse(text) as ErrorJson
  } catch {
    // not JSON
  }
  const d = body.error?.details
  const message =
    status === 429
      ? 'Too many requests. Please wait a minute and try again.'
      : (body.error?.message ?? 'Something went wrong. Please try again.')
  return new BookingError(status, message, d?.reason, d?.fields, d?.slots)
}

export function getAvailability(date: string) {
  return call<{ date: string; slots: Slot[] }>(`/v1/public/availability?date=${encodeURIComponent(date)}`)
}

/** Whole days the shop has closed (holidays), so the calendar can grey them out. */
export function getClosedDates() {
  return call<{ from: string; to: string; dates: string[] }>('/v1/public/closed-dates')
}

export function createBooking(body: BookingRequest) {
  return call<BookingCreated>('/v1/public/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

// Long enough for 1 MB on a slow phone connection.
const UPLOAD_TIMEOUT_MS = 90_000

/** Sends one shrunk photo (JPEG) of a booking just made. Sending a position twice is safe. */
export function uploadPhoto(token: string, position: number, photo: Blob) {
  return call<{ position: number }>(`/v1/public/booking-photos/${position}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'image/jpeg', Authorization: `Bearer ${token}` },
    body: photo,
    signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
  })
}

// A slow connection may need many minutes for 50 MB, so only a standstill ends it.
const VIDEO_STALL_MS = 60_000

/**
 * Sends the video of a booking just made. Sending it twice is safe. Uses
 * XMLHttpRequest because fetch can't report how much has been sent.
 */
export function uploadVideo(token: string, video: Blob, onProgress: (sent: number) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    let stall: ReturnType<typeof setTimeout>
    const watch = () => {
      clearTimeout(stall)
      stall = setTimeout(() => xhr.abort(), VIDEO_STALL_MS)
    }
    xhr.upload.onprogress = (e) => {
      watch()
      if (e.lengthComputable) onProgress(e.loaded / e.total)
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve()
      else reject(toError(xhr.status, xhr.responseText))
    }
    xhr.onerror = xhr.onabort = () => reject(new BookingError(0, 'The video did not upload.'))
    xhr.onloadend = () => clearTimeout(stall)
    xhr.open('PUT', `${API_BASE}/v1/public/booking-video`)
    xhr.setRequestHeader('Content-Type', video.type || 'video/mp4')
    xhr.setRequestHeader('Authorization', `Bearer ${token}`)
    watch()
    xhr.send(video)
  })
}

// Dates are always Sri Lanka dates (UTC+05:30), whatever the visitor's device says.
export function colomboToday(now = new Date()): string {
  return new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10)
}

export function addDays(date: string, days: number): string {
  const [y = 1970, m = 1, d = 1] = date.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10)
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function dateParts(date: string) {
  const [y = 1970, m = 1, d = 1] = date.split('-').map(Number)
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return { weekday: WEEKDAYS[wd] ?? '', weekdayLong: WEEKDAYS_LONG[wd] ?? '', day: d, month: MONTHS[m - 1] ?? '', year: y }
}

export function longDate(date: string): string {
  const p = dateParts(date)
  return `${p.weekdayLong} ${p.day} ${p.month} ${p.year}`
}

export function timeLabel(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}
