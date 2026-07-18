import { Services } from '@/components/Services'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Services | JK Electronics',
  description: 'Explore our premium auto lighting services in Nugegoda. We offer professional headlight bulb replacements, LED conversions, custom DRL styling, dual-tone horn fitting, and automotive electrical upgrades.',
}

export default function ServicesPage() {
  return <Services />
}
