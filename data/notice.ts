// Site-wide notice shown above the navigation bar on every page.
// To turn it off, set `enabled` to false and redeploy.
export const SITE_NOTICE = {
  enabled: false,
  message: 'We are upgrading our website. Online booking is coming soon.',
  // Shown after the message. The WhatsApp link and phone number come from data/site.ts.
  fallback: 'Until then, book',
}

// Space above the content of every inner page. The header is fixed, so this has
// to clear it, and the notice too while that is on.
export const PAGE_TOP = SITE_NOTICE.enabled ? 'pt-44 sm:pt-36' : 'pt-24'
