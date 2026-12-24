// Photos of the fault, added on the booking form. The browser shrinks each one
// before upload: quicker on mobile data, and saving it again drops the hidden
// data phones store in photos, such as the location.
// Limits match jk-electronics-api src/domain/booking-media.ts; change both together.
export const MAX_PHOTOS = 2
export const MAX_ORIGINAL_BYTES = 10 * 1024 * 1024
const MAX_UPLOAD_BYTES = 1024 * 1024
const MAX_SIDE = 1600

/** The message is safe to show to the customer. */
export class PhotoError extends Error {}

// Tried in order until the photo fits in MAX_UPLOAD_BYTES.
const ATTEMPTS: readonly { side: number; quality: number }[] = [
  { side: MAX_SIDE, quality: 0.82 },
  { side: MAX_SIDE, quality: 0.65 },
  { side: 1200, quality: 0.6 },
  { side: 900, quality: 0.5 },
]

async function load(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image() // unlike createImageBitmap, always turns the photo the right way up
    img.src = url
    await img.decode()
    return img
  } catch {
    throw new PhotoError(`We can't open "${file.name}". Try another photo, or take a screenshot of it and add that.`)
  } finally {
    URL.revokeObjectURL(url)
  }
}

function draw(img: HTMLImageElement, side: number, quality: number): Promise<Blob | null> {
  const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) return Promise.resolve(null)
  ctx.fillStyle = '#fff' // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
}

export async function shrinkPhoto(file: File): Promise<Blob> {
  if (file.size > MAX_ORIGINAL_BYTES) throw new PhotoError(`"${file.name}" is over 10 MB. Please pick a smaller photo.`)
  const img = await load(file)
  for (const { side, quality } of ATTEMPTS) {
    const blob = await draw(img, side, quality)
    if (blob && blob.type === 'image/jpeg' && blob.size <= MAX_UPLOAD_BYTES) return blob
  }
  throw new PhotoError(`We can't use "${file.name}". Please try another photo.`)
}
