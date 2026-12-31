// A small fireworks show on a see-through canvas. Used by components/NewYear.tsx.

type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; color: string; width: number }
type Rocket = { x: number; y: number; targetY: number; speed: number; color: string }

export type FireworksOptions = {
  /** Colours of the sparks, bright enough for the page behind them. */
  colors: readonly string[]
  /** Fireworks in the opening show, one after another. */
  opening: number
  /** Seconds between single fireworks after the opening. Null stops there. */
  thenEvery: number | null
  /** Asked before each launch: false skips it, e.g. once the page is scrolled. */
  mayLaunch: () => boolean
}

const OPENING_GAP_S = 0.75
const GRAVITY = 70
const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]
const between = (min: number, max: number) => min + Math.random() * (max - min)

/** Starts the show and returns the function that stops it. */
export function startFireworks(canvas: HTMLCanvasElement, options: FireworksOptions): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  let width = 0
  let height = 0
  const resize = () => {
    // Above 2x the extra pixels cost battery and cannot be seen.
    const scale = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.lineCap = 'round'
  }
  resize()
  window.addEventListener('resize', resize)

  let sparks: Spark[] = []
  let rockets: Rocket[] = []
  let launched = 0
  let untilNext = 0
  let last = 0
  let frame = 0
  let timer = 0

  const launch = () => {
    const phone = width < 768
    // Clear of the text: over the photo on phones, right of the greeting and
    // above the headline on wide screens.
    const x = (phone ? between(0.12, 0.9) : between(0.45, 0.94)) * width
    const lowest = phone ? 0.27 : x < width * 0.55 ? 0.18 : 0.4
    rockets.push({
      x,
      targetY: between(0.12, lowest) * height,
      y: height * 0.75,
      speed: height * 0.95,
      color: pick(options.colors),
    })
    launched++
  }

  const burst = ({ x, y, color }: Rocket) => {
    const phone = width < 768
    const second = pick(options.colors)
    const count = phone ? 45 : 75
    const reach = phone ? between(110, 160) : between(180, 270)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + between(-0.05, 0.05)
      const inner = i % 3 === 0
      const speed = reach * (inner ? between(0.35, 0.6) : between(0.85, 1.05))
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: between(1.1, 1.7),
        color: inner ? second : color,
        width: phone ? 1.8 : 2.2,
      })
    }
  }

  const draw = (now: number) => {
    // A slow frame, or a tab that was in the background, must not make sparks jump.
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    ctx.clearRect(0, 0, width, height)

    untilNext -= dt
    const opening = launched < options.opening
    if (untilNext <= 0 && (opening || options.thenEvery !== null)) {
      if (options.mayLaunch()) launch()
      untilNext = launched < options.opening ? OPENING_GAP_S : (options.thenEvery ?? 0)
    }

    ctx.globalAlpha = 0.8
    rockets = rockets.filter((r) => {
      r.y -= r.speed * dt
      if (r.y <= r.targetY) {
        burst(r)
        return false
      }
      ctx.strokeStyle = r.color
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(r.x, r.y)
      ctx.lineTo(r.x, r.y + 22)
      ctx.stroke()
      return true
    })

    const drag = Math.exp(-1.9 * dt)
    sparks = sparks.filter((s) => {
      s.age += dt
      if (s.age >= s.life) return false
      s.vx *= drag
      s.vy = s.vy * drag + GRAVITY * dt
      s.x += s.vx * dt
      s.y += s.vy * dt
      ctx.globalAlpha = Math.min(1, 1.6 * (1 - s.age / s.life))
      ctx.strokeStyle = s.color
      ctx.lineWidth = s.width
      ctx.beginPath()
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(s.x - s.vx * 0.15, s.y - s.vy * 0.15)
      ctx.stroke()
      return true
    })
    ctx.globalAlpha = 1

    if (rockets.length > 0 || sparks.length > 0) {
      frame = requestAnimationFrame(draw)
    } else if (launched < options.opening || options.thenEvery !== null) {
      // Nothing on screen: sleep until the next launch instead of drawing empty frames.
      timer = window.setTimeout(wake, Math.max(untilNext, 0.2) * 1000)
      untilNext = 0
    }
  }

  const wake = () => {
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }
  wake()

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    window.removeEventListener('resize', resize)
    ctx.clearRect(0, 0, width, height)
  }
}
