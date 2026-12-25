"use client"

import React from 'react'
import Link from 'next/link'
import {
  Wrench,
  Award,
  Users,
  ThumbsUp,
  MessageCircle,
} from 'lucide-react'
import { PageHeader } from './PageHeader'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { IMAGES, WHATSAPP_LINK, BUSINESS } from '@/data/site'

const STATS = [
  {
    value: '10+',
    label: 'Years of Experience',
  },
  {
    value: '5,000+',
    label: 'Vehicles Serviced',
  },
  {
    value: '100%',
    label: 'Genuine Parts',
  },
  {
    value: '4.9★',
    label: 'Customer Rating',
  },
]

const VALUES = [
  {
    icon: Award,
    title: 'Quality First',
    text: 'We fit genuine Philips and trusted brand parts — no cheap shortcuts that fail on the road.',
  },
  {
    icon: Wrench,
    title: 'Skilled Craftsmanship',
    text: 'Every install is done by experienced hands with clean wiring and a factory-neat finish.',
  },
  {
    icon: Users,
    title: 'Honest Advice',
    text: 'We recommend only what your vehicle actually needs, with clear, upfront pricing.',
  },
  {
    icon: ThumbsUp,
    title: 'Trusted Locally',
    text: 'A go-to name in Nugegoda for headlights, custom lighting and automotive electrical work.',
  },
]

export function About() {
  return (
    <div className="relative min-h-screen bg-slate-950">
      <PageHeader
        crumb="About"
        eyebrow="About Us"
        title="Your Local Lighting & Sound Specialists"
        subtitle="At JK Electronics we've spent years perfecting automotive lighting, custom mods and electrical work for drivers across Nugegoda."
        image={IMAGES.garage}
      />

      {/* Intro Section */}
      <section className="relative overflow-hidden bg-slate-950 pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-page items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900">
              <img
                src={IMAGES.carAbout}
                alt="Inside the JK Electronics workshop"
                className="w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#E11D2E]">
              <span className="h-px w-6 bg-[#E11D2E]" />
              Who We Are
            </span>
            <h2 className="mt-3 font-display text-4xl font-normal uppercase leading-tight tracking-wider text-white sm:text-5xl">
              Bright Ideas, Built to Last
            </h2>
            <div className="mt-6 space-y-5 font-sans text-base leading-relaxed text-slate-300">
              <p>
                {BUSINESS.name} started with a simple goal — help drivers see
                the road clearly and give their vehicles a bold, standout look.
                Today we&apos;re a full automotive lighting, sound and electrical
                shop trusted by the local community.
              </p>
              <p>
                From foggy old headlights to full custom LED and projector
                builds, dual-tone horns, DRLs and tail light repairs — we handle
                it all with genuine parts and meticulous workmanship. We also
                service everyday home electronics.
              </p>
              <p>
                Visit us at{' '}
                <span className="font-semibold text-white">
                  {BUSINESS.address}
                </span>{' '}
                — right in front of Wijerama DSI.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="relative overflow-hidden bg-[#E11D2E] shadow-[inset_0_0_50px_rgba(0,0,0,0.2)]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-10 top-0 h-full w-40 -skew-x-12 bg-white" />
          <div className="absolute left-32 top-0 h-full w-24 -skew-x-12 bg-white/50" />
        </div>
        <div className="relative mx-auto grid max-w-page grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-5xl font-normal text-white sm:text-6xl">
                {stat.value}
              </p>
              <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-wider text-white/90">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Trust, Quality & Craftsmanship"
            subtitle="The principles behind every job that rolls through our workshop."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-white/5 bg-slate-900 p-6 transition-colors hover:border-[#E11D2E]/50">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#E11D2E]/10 border border-[#E11D2E]/20 text-[#E11D2E]">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-normal uppercase tracking-wider text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-slate-400">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t border-white/5 bg-slate-900 py-16">
        <Reveal className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-normal uppercase tracking-wider text-white sm:text-4xl">
            Come See the Difference
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-sans text-slate-400">
            Have a project in mind? Talk to us and let&apos;s plan your upgrade.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-7 py-3.5 font-display text-base font-normal uppercase tracking-wider text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-5 w-5 fill-white" />
              Message Us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-7 py-3.5 font-display text-base font-normal uppercase tracking-wider text-white transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
            >
              Find Us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
