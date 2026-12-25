// The optional video of the fault, added on the booking form. It is sent as the
// phone made it; the API then keeps a small copy of the first MAX_VIDEO_SECONDS.
// Limits match jk-electronics-api src/domain/booking-media.ts; change both together.
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024
export const MAX_VIDEO_SECONDS = 20

/** The message is safe to show to the customer. */
export class VideoError extends Error {}

export function fileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / 1024 / 1024).toFixed(1).replace(/\.0$/, '')} MB`
}

// MP4 and MOV files name their format in bytes 4 to 11. These names are photos
// (iPhone HEIC, AVIF) or sound only. The API makes the same check.
const NOT_VIDEO = /^(hei[cxms]|hev[cxms]|mif1|msf1|avif|avis|crx |M4A |M4B |M4P )$/

/** Checks the content, not the name, so a renamed file is caught before a long upload. */
export async function checkVideo(file: File): Promise<void> {
  let format: string
  try {
    format = String.fromCharCode(...new Uint8Array(await file.slice(4, 12).arrayBuffer()))
  } catch {
    throw new VideoError(`We can't open "${file.name}". Please choose it again or try another video.`)
  }
  if (format.length < 8 || !format.startsWith('ftyp') || NOT_VIDEO.test(format.slice(4))) {
    throw new VideoError(`"${file.name}" is not an MP4 or MOV video. Please choose an MP4 or MOV file.`)
  }
  if (file.size > MAX_VIDEO_BYTES) {
    // Rounded up, so a file just over the limit never reads as "50 MB".
    const mb = Math.ceil((file.size / 1024 / 1024) * 10) / 10
    throw new VideoError(`"${file.name}" is ${mb} MB. The limit is 50 MB, so please choose a shorter video.`)
  }
}
