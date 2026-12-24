import React from 'react'
import { Contact } from '@/components/Contact'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact, Location & Opening Hours | JK Electronics, Nugegoda',
  description:
    'Find JK Electronics at 473/D High Level Road, Nugegoda, in front of Wijerama DSI. Open every day. Call or WhatsApp 077 038 3637, or get directions.',
  path: '/contact',
})

export default function ContactPage() {
  return <Contact />
}
