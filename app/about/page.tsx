import { About } from '@/components/About'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | JK Electronics',
  description: 'Learn more about JK Electronics, your trusted local specialist in Nugegoda for premium automotive headlights, custom upgrades, audio fittings, and electronic repairs.',
}

export default function AboutPage() {
  return <About />
}
