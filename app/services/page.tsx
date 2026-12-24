import { Services } from '@/components/Services'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Headlight, LED, DRL & Horn Fitting in Nugegoda | JK Electronics',
  description:
    'Headlight bulb replacement, LED and projector upgrades, custom DRLs, horn fitting, and fog lamp, tail light and spoiler light repair in Wijerama, Nugegoda.',
  path: '/services',
})

export default function ServicesPage() {
  return <Services />
}
