"use client"

import React, { useState } from 'react'
import { Wrench, X } from 'lucide-react'
import { SITE_NOTICE } from '@/data/notice'
import { BUSINESS, TEL_LINK, WHATSAPP_LINK } from '@/data/site'

// Slim maintenance / announcement bar. Rendered inside the fixed header so it
// stays visible on scroll and never overlaps the navigation.
export function SiteNotice() {
  const [dismissed, setDismissed] = useState(false)

  if (!SITE_NOTICE.enabled || dismissed) return null

  return (
    <div
      role="region"
      aria-label="Site notice"
      className="bg-[#E11D2E] text-white"
    >
      <div className="mx-auto flex max-w-page items-start gap-2 px-4 py-2 sm:items-center sm:px-6 lg:px-8">
        <Wrench className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
        <p className="flex-1 font-sans text-xs leading-snug sm:text-center sm:text-sm">
          <span className="font-semibold">{SITE_NOTICE.message}</span>{' '}
          {SITE_NOTICE.fallback}{' '}
          {WHATSAPP_LINK && (
            <>
              {'on '}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2 hover:no-underline"
              >
                WhatsApp
              </a>
              {' or call '}
            </>
          )}
          {!WHATSAPP_LINK && 'by calling '}
          <a
            href={TEL_LINK}
            className="font-semibold underline underline-offset-2 hover:no-underline"
          >
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss notice"
          title="Close"
          className="-my-1 inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/60 bg-white/15 px-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#E11D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E11D2E] sm:px-3"
        >
          <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          <span className="hidden sm:inline">Close</span>
        </button>
      </div>
    </div>
  )
}
