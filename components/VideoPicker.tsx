"use client"

import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Video, X } from 'lucide-react'
import { MAX_VIDEO_BYTES, MAX_VIDEO_SECONDS, VideoError, checkVideo, fileSize } from '@/lib/video'
import { JKSpinner } from './JKSpinner'

export type PickedVideo = { file: File; preview: string }

/** One optional video of the fault, checked and previewed here and uploaded only after the booking is saved. */
export function VideoPicker({
  video,
  onChange,
  onBusy,
  disabled,
}: {
  video: PickedVideo | null
  onChange: (video: PickedVideo | null) => void
  onBusy: (busy: boolean) => void
  disabled: boolean
}) {
  const input = useRef<HTMLInputElement>(null)
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [seconds, setSeconds] = useState<number | null>(null)
  const [playable, setPlayable] = useState(true)
  const preview = useRef<string | null>(null)

  // Free the preview when the customer leaves the page.
  useEffect(
    () => () => {
      if (preview.current) URL.revokeObjectURL(preview.current)
    },
    [],
  )

  function show(file: File | null) {
    if (preview.current) URL.revokeObjectURL(preview.current)
    preview.current = file && URL.createObjectURL(file)
    setSeconds(null)
    setPlayable(true)
    onChange(file && preview.current ? { file, preview: preview.current } : null)
  }

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = '' // so the same video can be picked again after removing it
    if (!file) return
    setError(null)
    setChecking(true)
    onBusy(true)
    try {
      await checkVideo(file)
      show(file)
    } catch (err) {
      // A video chosen earlier stays.
      setError(err instanceof VideoError ? err.message : `We can't use "${file.name}". Please try another video.`)
    }
    setChecking(false)
    onBusy(false)
  }

  function remove() {
    show(null)
    setError(null)
    input.current?.focus()
  }

  return (
    <div role="group" aria-labelledby="video-label" aria-describedby="video-help">
      <p id="video-label" className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">
        Video <span className="font-normal normal-case tracking-normal">(optional, one)</span>
      </p>
      {video && (
        <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-slate-950">
          {playable ? (
            <video
              key={video.preview}
              // The time makes iPhones show the first picture instead of a black box.
              src={`${video.preview}#t=0.001`}
              controls
              playsInline
              preload="metadata"
              aria-label="Preview of your video"
              onLoadedMetadata={(e) => {
                const { duration, videoWidth } = e.currentTarget
                if (Number.isFinite(duration)) setSeconds(duration)
                // Sound but no picture: this browser can't show the video format.
                if (videoWidth === 0) setPlayable(false)
              }}
              onError={() => setPlayable(false)}
              className="mx-auto block max-h-80 w-full bg-[#000]"
            />
          ) : (
            <p role="status" className="p-4 font-sans text-sm text-slate-200">
              This browser can&apos;t show a preview of this video, but you can still send it.
            </p>
          )}
          <div className="flex items-center justify-between gap-3 p-3 font-sans text-sm">
            <p className="min-w-0 text-slate-200">
              <span className="block truncate">{video.file.name}</span>
              <span className="text-xs text-slate-400">
                {fileSize(video.file.size)}
                {seconds !== null && `, ${Math.max(1, Math.round(seconds))} seconds`}
              </span>
            </p>
            <button
              type="button"
              disabled={disabled}
              onClick={remove}
              aria-label="Remove video"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-[#fff]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          {seconds !== null && seconds > MAX_VIDEO_SECONDS + 0.5 && (
            <p role="status" className="border-t border-white/10 p-3 font-sans text-sm text-amber-300">
              This video is longer than {MAX_VIDEO_SECONDS} seconds, so the shop may only see the first {MAX_VIDEO_SECONDS} seconds.
            </p>
          )}
        </div>
      )}
      <input
        ref={input}
        id="video-input"
        type="file"
        accept="video/mp4,video/quicktime,.mp4,.mov"
        disabled={disabled || checking}
        onChange={(e) => void pick(e)}
        className="peer sr-only"
      />
      <label
        htmlFor="video-input"
        className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-white/20 bg-slate-950 px-4 py-4 font-sans text-sm font-semibold text-slate-200 transition-colors hover:border-[#E11D2E] hover:text-white peer-focus-visible:border-[#E11D2E] peer-focus-visible:ring-1 peer-focus-visible:ring-[#E11D2E] peer-disabled:cursor-not-allowed peer-disabled:opacity-60"
      >
        {checking ? <JKSpinner size="sm" label={null} /> : <Video className="h-5 w-5" aria-hidden="true" />}
        {checking ? 'Checking video…' : video ? 'Choose a different video' : 'Add a video of the problem'}
      </label>
      <p role="alert" className={error ? 'mt-1.5 font-sans text-sm text-red-300' : 'sr-only'}>
        {error}
      </p>
      <p id="video-help" className="mt-2 font-sans text-xs leading-relaxed text-slate-400">
        MP4 or MOV, up to {MAX_VIDEO_BYTES / 1024 / 1024} MB. Keep it under {MAX_VIDEO_SECONDS} seconds: only the first {MAX_VIDEO_SECONDS} seconds of a longer video are kept.
      </p>
    </div>
  )
}
