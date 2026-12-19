"use client"

import { currentTheme } from '@/lib/theme'
import { useEffect, useRef } from 'react'

// Cloudflare Turnstile spam check. Tokens can be used once: the parent bumps
// `resetKey` after every submit so the widget issues a fresh one.
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

function loadScript(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile'))))
    script.addEventListener('error', () => reject(new Error('turnstile')))
  })
}

export function Turnstile({
  siteKey,
  resetKey,
  onToken,
  onError,
}: {
  siteKey: string
  resetKey: number
  onToken: (token: string | null) => void
  onError: () => void
}) {
  const box = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)
  const cb = useRef({ onToken, onError })
  useEffect(() => {
    cb.current = { onToken, onError }
  })

  useEffect(() => {
    let cancelled = false
    loadScript().then(
      (ts) => {
        if (cancelled || !box.current || widget.current) return
        widget.current = ts.render(box.current, {
          sitekey: siteKey,
          theme: currentTheme(), // matches the site's light or dark mode
          callback: (t: string) => cb.current.onToken(t),
          'expired-callback': () => cb.current.onToken(null),
          'error-callback': () => {
            cb.current.onToken(null)
            cb.current.onError()
          },
        })
      },
      () => cb.current.onError(),
    )
    return () => {
      cancelled = true
      if (widget.current && window.turnstile) window.turnstile.remove(widget.current)
      widget.current = null
    }
  }, [siteKey])

  useEffect(() => {
    if (resetKey > 0 && widget.current && window.turnstile) {
      window.turnstile.reset(widget.current)
      cb.current.onToken(null)
    }
  }, [resetKey])

  return <div ref={box} className="min-h-[65px]" />
}
