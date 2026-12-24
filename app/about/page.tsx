import { About } from '@/components/About'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About JK Electronics | Auto Lighting Shop in Nugegoda',
  description:
    'JK Electronics is an automotive lighting, sound and electrical shop on High Level Road, Nugegoda, in front of Wijerama DSI. See how we work and what we fit.',
  path: '/about',
})

export default function AboutPage() {
  return <About />
}
