import { PageHeader } from '@/components/PageHeader'
import { Booking } from '@/components/Booking'
import { IMAGES } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Book a Visit | JK Electronics, Wijerama, Nugegoda',
  description:
    'Reserve a time at JK Electronics in Wijerama, Nugegoda for headlight, LED, projector, horn and auto electrical work. Pick a day and time online and we confirm on WhatsApp.',
  path: '/book',
})

export default function BookPage() {
  return (
    <div className="bg-slate-950">
      <PageHeader
        crumb="Book a visit"
        eyebrow="Book a visit"
        title="Reserve your time"
        subtitle="Pick a day and a time that suits you. We'll confirm on WhatsApp before your visit."
        image={IMAGES.garage}
      />
      <section className="relative pb-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <Booking />
        </div>
      </section>
    </div>
  )
}
