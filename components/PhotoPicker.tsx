"use client"

import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { MAX_PHOTOS, PhotoError, shrinkPhoto } from '@/lib/photos'
import { JKSpinner } from './JKSpinner'

export type PickedPhoto = { id: string; name: string; blob: Blob; preview: string }

/** Optional photos of the fault. They are shrunk here and uploaded only after the booking is saved. */
export function PhotoPicker({
  photos,
  onChange,
  onBusy,
  disabled,
}: {
  photos: PickedPhoto[]
  onChange: (update: (photos: PickedPhoto[]) => PickedPhoto[]) => void
  onBusy: (busy: boolean) => void
  disabled: boolean
}) {
  const input = useRef<HTMLInputElement>(null)
  const [preparing, setPreparing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const previews = useRef(new Set<string>())
  const free = MAX_PHOTOS - photos.length

  // Free the previews when the customer leaves the page.
  useEffect(() => {
    const urls = previews.current
    return () => urls.forEach((u) => URL.revokeObjectURL(u))
  }, [])

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    e.target.value = '' // so the same photo can be picked again after removing it
    if (files.length === 0) return
    const problems = files.length > free ? [`You can add up to ${MAX_PHOTOS} photos, so the extra ones were left out.`] : []
    setError(null)
    setPreparing(true)
    onBusy(true)
    for (const file of files.slice(0, free)) {
      try {
        const blob = await shrinkPhoto(file)
        const preview = URL.createObjectURL(blob)
        previews.current.add(preview)
        onChange((p) => [...p, { id: preview, name: file.name, blob, preview }])
      } catch (err) {
        problems.push(err instanceof PhotoError ? err.message : `We can't use "${file.name}". Please try another photo.`)
      }
    }
    setPreparing(false)
    onBusy(false)
    setError(problems.join(' ') || null)
  }

  function remove(photo: PickedPhoto) {
    onChange((p) => p.filter((x) => x.id !== photo.id))
    URL.revokeObjectURL(photo.preview)
    previews.current.delete(photo.preview)
    setError(null)
    input.current?.focus()
  }

  return (
    <div role="group" aria-labelledby="photos-label" aria-describedby="photos-help">
      <p id="photos-label" className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">
        Photos <span className="font-normal normal-case tracking-normal">(optional, up to {MAX_PHOTOS})</span>
      </p>
      {photos.length > 0 && (
        <ul className="mt-2 grid grid-cols-2 gap-3">
          {photos.map((p, i) => (
            <li key={p.id} className="relative overflow-hidden rounded-xl border border-white/10 bg-slate-950">
              {/* eslint-disable-next-line @next/next/no-img-element -- a local preview, nothing to optimise */}
              <img src={p.preview} alt={`Photo ${i + 1}: ${p.name}`} className="aspect-[4/3] w-full object-cover" />
              <button
                type="button"
                disabled={disabled}
                onClick={() => remove(p)}
                aria-label={`Remove photo ${i + 1}`}
                className="absolute right-1.5 top-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#090a0f]/80 text-[#fff] transition-colors hover:bg-[#E11D2E]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        ref={input}
        id="photos-input"
        type="file"
        accept="image/*"
        multiple={free > 1}
        disabled={disabled || preparing || free === 0}
        onChange={(e) => void pick(e)}
        className="peer sr-only"
      />
      {free > 0 && (
        <label
          htmlFor="photos-input"
          className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-white/20 bg-slate-950 px-4 py-4 font-sans text-sm font-semibold text-slate-200 transition-colors hover:border-[#E11D2E] hover:text-white peer-focus-visible:border-[#E11D2E] peer-focus-visible:ring-1 peer-focus-visible:ring-[#E11D2E] peer-disabled:cursor-not-allowed peer-disabled:opacity-60"
        >
          {preparing ? <JKSpinner size="sm" label={null} /> : <ImagePlus className="h-5 w-5" aria-hidden="true" />}
          {preparing ? 'Preparing photo…' : photos.length === 0 ? 'Add photos of the problem' : 'Add another photo'}
        </label>
      )}
      <p role="alert" className={error ? 'mt-1.5 font-sans text-sm text-red-300' : 'sr-only'}>
        {error}
      </p>
      <p id="photos-help" className="mt-2 font-sans text-xs leading-relaxed text-slate-400">
        Seen only by the shop and deleted after 120 days. Please avoid showing faces or documents.
      </p>
    </div>
  )
}
