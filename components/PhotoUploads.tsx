"use client"

import { useEffect, useState } from 'react'
import { CheckCircle2, CircleAlert } from 'lucide-react'
import { BookingError, uploadPhoto, type BookingCreated } from '@/lib/booking-api'
import { whatsappTo } from '@/lib/whatsapp'
import { JKSpinner } from './JKSpinner'
import type { PickedPhoto } from './PhotoPicker'

type Status = 'waiting' | 'sending' | 'sent' | 'failed'
type Item = { photo: PickedPhoto; position: number; status: Status; retry: boolean }

// Trying again can't fix these: the upload pass ran out, the site is at its
// daily limit, or the file itself was refused.
const FINAL_REASONS = new Set(['UPLOAD_EXPIRED', 'DAILY_LIMIT', 'NOT_A_PHOTO', 'TOO_LARGE'])

/** Sends the photos of a saved booking, one at a time. */
export function usePhotoUploads() {
  const [items, setItems] = useState<Item[]>([])
  const patch = (position: number, change: Partial<Item>) =>
    setItems((list) => list.map((i) => (i.position === position ? { ...i, ...change } : i)))

  async function send(list: Item[], token: string | undefined) {
    for (const { photo, position } of list) {
      patch(position, { status: 'sending' })
      try {
        if (!token) throw new BookingError(401, 'No upload pass', 'UPLOAD_EXPIRED')
        await uploadPhoto(token, position, photo.blob)
        patch(position, { status: 'sent' })
      } catch (err) {
        patch(position, { status: 'failed', retry: !(err instanceof BookingError && err.reason && FINAL_REASONS.has(err.reason)) })
      }
    }
  }

  return {
    items,
    start(photos: PickedPhoto[], booking: BookingCreated) {
      const list = photos.map((photo, i): Item => ({ photo, position: i + 1, status: 'waiting', retry: false }))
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

export function PhotoUploads({ items, reference, onRetry }: { items: Item[]; reference: string; onRetry: () => void }) {
  const sending = items.find((i) => i.status === 'sending')
  const busy = items.some((i) => i.status === 'sending' || i.status === 'waiting')
  const failed = items.filter((i) => i.status === 'failed')

  // Leaving now would lose the photos, so the browser asks first.
  useEffect(() => {
    if (!busy) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [busy])

  if (items.length === 0) return null
  const many = items.length > 1
  return (
    <div className="mx-auto mt-5 max-w-md rounded-xl border border-white/10 bg-slate-950 p-4 text-left font-sans text-sm">
      <p role="status" className="flex items-center gap-2 text-slate-200">
        {busy ? (
          <>
            <JKSpinner size="sm" label={null} />
            Uploading photo {sending?.position ?? 1} of {items.length}. Please keep this page open.
          </>
        ) : failed.length > 0 ? (
          <>
            <CircleAlert className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            Your booking request is safe, but {failed.length === items.length ? (many ? 'the photos' : 'the photo') : `photo ${failed[0]?.position}`} did not upload.
          </>
        ) : (
          <>
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
            {many ? `${items.length} photos` : 'Photo'} added to your request.
          </>
        )}
      </p>
      {!busy && failed.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {failed.some((i) => i.retry) && (
            <button type="button" onClick={onRetry} className="rounded-md bg-[#E11D2E] px-4 py-2.5 font-semibold text-[#fff] hover:bg-[#b81422]">
              Try again
            </button>
          )}
          <a
            href={whatsappTo(`Hi JK Electronics, my booking reference is ${reference}. Here are photos of the problem:`)}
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
