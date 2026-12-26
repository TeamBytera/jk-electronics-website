import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Navigation,
} from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Reveal } from '@/components/ui/Reveal'
import { PAGE_TOP } from '@/data/notice'
import { BUSINESS, HOURS, WHATSAPP_LINK, TEL_LINK, MAIL_LINK, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '@/data/site'

export function Contact() {
  return (
    <div className="relative min-h-screen bg-slate-950">
      {/* ── Background Automotive Overlay ───────────────────────────────── */}
      <div className="absolute inset-0 z-0 h-[50vh] overflow-hidden">
        <img
          src="/images/hero.png"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      {/* ── Page Content ───────────────────────────────────────────────── */}
      <div className={`relative z-10 mx-auto max-w-page px-4 ${PAGE_TOP} pb-24 sm:px-6 lg:px-8`}>
        {/* Header Section */}
        <Breadcrumbs items={[{ label: 'Contact' }]} />
        <div className="mt-6 max-w-2xl pb-12">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E11D2E]">
              — Contact
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-wider text-white sm:text-5xl md:text-6xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              The fastest way to reach us is WhatsApp — send your vehicle details and we&apos;ll reply quickly.
            </p>
          </Reveal>
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column (5 Cols) - Contact Details & Opening Hours */}
          <div className="space-y-6 lg:col-span-5">
            {/* Card 1: Chat on WhatsApp */}
            <Reveal delay={0.1}>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[#25D366] p-5 text-white shadow-[0_0_30px_rgba(37,211,102,0.2)] transition-all hover:scale-[1.02] hover:bg-[#20ba59]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
                  <MessageCircle className="h-7 w-7 fill-white" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-normal uppercase tracking-wider">
                    Chat on WhatsApp
                  </h3>
                  <p className="mt-0.5 text-sm text-white/90">
                    Tap to start a conversation now
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Card 2: Call Us */}
            <Reveal delay={0.2}>
              <a
                href={TEL_LINK}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-slate-900 p-5 text-white transition-all hover:scale-[1.02] hover:border-white/10"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E]/10 border border-[#E11D2E]/20 text-[#E11D2E]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-normal uppercase tracking-wider text-slate-400">
                    Call Us
                  </h3>
                  <p className="mt-0.5 text-base font-semibold text-white">
                    {BUSINESS.phoneDisplay}
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Card 3: Email Us */}
            <Reveal delay={0.3}>
              <a
                href={MAIL_LINK}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-slate-900 p-5 text-white transition-all hover:scale-[1.02] hover:border-white/10"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E]/10 border border-[#E11D2E]/20 text-[#E11D2E]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-normal uppercase tracking-wider text-slate-400">
                    Email Us
                  </h3>
                  <p className="mt-0.5 text-base font-semibold text-white">
                    {BUSINESS.email}
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Card 4: Opening Hours */}
            <Reveal delay={0.4}>
              <div className="rounded-2xl border border-white/5 bg-slate-900 p-6 text-white">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#E11D2E]" />
                  <h3 className="font-display text-xl font-normal uppercase tracking-wider">
                    Opening Hours
                  </h3>
                </div>
                <ul className="mt-6 space-y-3.5 text-sm text-slate-400">
                  {HOURS.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between border-b border-white/5 pb-2.5 last:border-0 last:pb-0"
                    >
                      <span className="font-medium text-slate-300">{h.day}</span>
                      <span className={`font-semibold ${h.time === 'Closed' ? 'text-[#E11D2E]' : 'text-slate-200'}`}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right Column (7 Cols) - Visit the Shop & Google Map */}
          <div className="lg:col-span-7">
            <Reveal delay={0.2}>
              <div className="flex flex-col rounded-2xl border border-white/5 bg-slate-900 overflow-hidden">
                {/* Visit Shop Header */}
                <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E11D2E]" />
                    <div>
                      <h3 className="font-display text-xl font-normal uppercase tracking-wider text-white">
                        Visit the Shop
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {BUSINESS.address}
                        <br />
                        <span className="text-xs text-slate-500">({BUSINESS.addressNote})</span>
                      </p>
                    </div>
                  </div>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E11D2E] px-4 py-2.5 font-display text-xs font-normal uppercase tracking-widest text-white transition-all hover:scale-[1.03] hover:bg-[#b81422] shadow-[0_0_15px_rgba(225,29,46,0.3)] shrink-0 self-start sm:self-center"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Directions
                  </a>
                </div>
                {/* Embed Google Map iframe */}
                <div className="relative w-full h-[450px]">
                  <iframe
                    src={MAPS_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full"
                  ></iframe>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Banner WhatsApp */}
        <Reveal delay={0.3} className="mt-8">
          <div className="relative overflow-hidden rounded-2xl border border-[#E11D2E]/30 bg-slate-900 p-8 shadow-[0_0_30px_rgba(225,29,46,0.15)]">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -left-10 top-0 h-full w-40 -skew-x-12 bg-white" />
              <div className="absolute left-32 top-0 h-full w-24 -skew-x-12 bg-white/50" />
            </div>
            <div className="relative flex flex-col items-center justify-between gap-6 md:flex-row text-center md:text-left">
              <div>
                <h3 className="font-display text-2xl font-normal uppercase tracking-wider text-white sm:text-3xl">
                  Prefer to message? We&apos;re one tap away.
                </h3>
                <p className="mt-1.5 text-slate-400">
                  Send us your vehicle model and what you need — we&apos;ll get right back to you.
                </p>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 font-display text-base font-normal uppercase tracking-widest text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-5 w-5 fill-white" />
                Open WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
