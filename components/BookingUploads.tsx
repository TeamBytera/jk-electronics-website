"use client"

import { useEffect, useState } from 'react'
import { CheckCircle2, CircleAlert } from 'lucide-react'
import { BookingError, uploadPhoto, uploadVideo, type BookingCreated } from '@/lib/booking-api'
import { whatsappTo } from '@/lib/whatsapp'
import { JKSpinner } from './JKSpinner'
import type { PickedPhoto } from './PhotoPicker'
import type { PickedVideo } from './VideoPicker'

type Status = 'waiting' | 'sending' | 'sent' | 'failed'
/** `position` is the photo's number, from 1, or null for the video. `sent` is 0 to 1. */
type Item = { file: Blob; position: number | null; status: Status; retry: boolean; sent: number }

// Trying again can't fix these: the upload pass ran out, the site is at its
// daily limit, or the file itself was refused.
const FINAL_REASONS = new Set(['UPLOAD_EXPIRED', 'DAILY_LIMIT', 'NOT_A_PHOTO', 'NOT_A_VIDEO', 'TOO_LARGE'])

/** Sends the photos and then the video of a saved booking, one at a time. */
export function useBookingUploads() {
  const [items, setItems] = useState<Item[]>([])
  const patch = (position: number | null, change: Partial<Item>) =>
    setItems((list) => list.map((i) => (i.position === position ? { ...i, ...change } : i)))

  async function send(list: Item[], token: string | undefined) {
    for (const { file, position } of list) {
      patch(position, { status: 'sending', sent: 0 })
      try {
        if (!token) throw new BookingError(401, 'No upload pass', 'UPLOAD_EXPIRED')
        if (position === null) await uploadVideo(token, file, (sent) => patch(position, { sent }))
        else await uploadPhoto(token, position, file)
        patch(position, { status: 'sent' })
      } catch (err) {
        patch(position, { status: 'failed', retry: !(err instanceof BookingError && err.reason && FINAL_REASONS.has(err.reason)) })
      }
    }
  }

  return {
    items,
    start(photos: PickedPhoto[], video: PickedVideo | null, booking: BookingCreated) {
      const fresh = { status: 'waiting' as const, retry: false, sent: 0 }
      const list: Item[] = photos.map((photo, i) => ({ ...fresh, file: photo.blob, position: i + 1 }))
      if (video) list.push({ ...fresh, file: video.file, position: null })
      setItems(list)
      void send(list, booking.upload?.token)
    },
    retry(booking: BookingCreated) {
      const failed = items.filter((i) => i.status === 'failed' && i.retry)
      setItems((list) => list.map((i) => (failed.some((f) => f.position === i.position) ? { ...i, status: 'waiting' } : i)))
      void send(failed, booking.upload?.token)
    },
  }
}

const join = (words: string[]) => words.join(' and ')

/** "2 photos and the video" */
function names(items: Item[]): string {
  const photos = items.filter((i) => i.position !== null).length
  const words: string[] = []
  if (photos > 0) words.push(photos === 1 ? '1 photo' : `${photos} photos`)
  if (items.length > photos) words.push('the video')
  return join(words)
}

export function BookingUploads({ items, reference, onRetry }: { items: Item[]; reference: string; onRetry: () => void }) {
  const sending = items.find((i) => i.status === 'sending')
  const busy = items.some((i) => i.status === 'sending' || i.status === 'waiting')
  const failed = items.filter((i) => i.status === 'failed')

  // Leaving now would lose the files, so the browser asks first.
  useEffect(() => {
    if (!busy) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [busy])

  if (items.length === 0) return null
  const photoCount = items.filter((i) => i.position !== null).length
  const video = sending?.position === null ? sending : undefined
  const percent = Math.round((video?.sent ?? 0) * 100)
  const kinds = join([...(failed.some((i) => i.position !== null) ? ['photos'] : []), ...(failed.some((i) => i.position === null) ? ['a video'] : [])])
  return (
    <div className="mx-auto mt-5 max-w-md rounded-xl border border-white/10 bg-slate-950 p-4 text-left font-sans text-sm">
      <p role="status" className="flex items-center gap-2 text-slate-200">
        {busy ? (
          <>
            <JKSpinner size="sm" label={null} />
            Uploading {video ? 'your video' : `photo ${sending?.position ?? 1} of ${photoCount}`}. Please keep this page open.
          </>
        ) : failed.length > 0 ? (
          <>
            <CircleAlert className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            Your booking request is safe, but {names(failed)} did not upload.
          </>
        ) : (
          <>
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
            Added to your request: {names(items)}.
          </>
        )}
      </p>
      {video && (
        <div className="mt-3 flex items-center gap-3">
          <div
            role="progressbar"
            aria-label="Video upload"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="h-2 flex-1 overflow-hidden rounded-full bg-white/10"
          >
            <div className="h-full rounded-full bg-[#E11D2E] transition-[width]" style={{ width: `${percent}%` }} />
          </div>
          <span className="w-10 text-right tabular-nums text-slate-200" aria-hidden="true">
            {percent}%
          </span>
        </div>
      )}
      {!busy && failed.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {failed.some((i) => i.retry) && (
            <button type="button" onClick={onRetry} className="rounded-md bg-[#E11D2E] px-4 py-2.5 font-semibold text-[#fff] hover:bg-[#b81422]">
              Try again
            </button>
          )}
          <a
            href={whatsappTo(`Hi JK Electronics, my booking reference is ${reference}. I am sending ${kinds} of the problem:`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white/20 px-4 py-2.5 font-semibold text-white hover:border-[#25D366]"
          >
            Send on WhatsApp instead
          </a>
        </div>
      )}
    </div>
  )
}
