"use client"

import React from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { Reveal } from './ui/Reveal'
import { SERVICES, IMAGES, WHATSAPP_LINK } from '@/data/site'
import { whatsappTo } from '@/lib/whatsapp'

export function Services() {
  return (
    <div className="relative min-h-screen bg-slate-950 pb-20">
      {/* Services Header */}
      <PageHeader
        crumb="Services"
        eyebrow="OUR SERVICES"
        title="LIGHTING, SOUND & ELECTRICAL EXPERTS"
        subtitle="Everything from headlight restoration to custom LED builds and horn upgrades — done right the first time."
        image={IMAGES.garage}
      />

      {/* Services List Section */}
      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24 sm:space-y-32">
            {SERVICES.map((service, i) => {
              const isEven = i % 2 === 0
              const whatsappUrl = whatsappTo(
                `Hi JK Electronics, I would like to inquire about the "${service.title}" service for my vehicle.`
              )

              return (
                <div
                  key={service.title}
                  className={`grid items-center gap-12 lg:grid-cols-12 lg:gap-20 ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Image Column */}
                  <div
                    className={`relative lg:col-span-7 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Reveal>
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl aspect-[16/10]">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className="h-full w-full object-cover opacity-90 transition-transform duration-500 hover:scale-103"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                      </div>
                    </Reveal>
                  </div>

                  {/* Info Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Reveal delay={0.1}>
                      {/* Icon Badge */}
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E11D2E] text-white shadow-[0_0_15px_rgba(225,29,46,0.35)]">
                        <service.icon className="h-5 w-5" />
                      </div>

                      {/* Title */}
                      <h2 className="mt-4 font-display text-3xl font-normal uppercase tracking-wider text-white sm:text-4xl">
                        {service.title}
                      </h2>

                      {/* Description */}
                      <p className="mt-4 font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
                        {service.description}
                      </p>

                      {/* WhatsApp Link */}
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-6 inline-flex items-center gap-1.5 font-display text-sm font-normal uppercase tracking-widest text-[#E11D2E] transition-colors hover:text-[#b81422]"
                      >
                        Enquire on Whatsapp
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </a>
                    </Reveal>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="relative border-t border-white/5 bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E11D2E]">
                — THE DIFFERENCE
              </span>
              <h2 className="mt-3 font-display text-4xl font-normal uppercase tracking-wider text-white sm:text-5xl">
                BEFORE & AFTER
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-sans text-sm text-slate-400 sm:text-base">
                Dull, foggy and dim — transformed into crisp, bright, road-ready lighting.
              </p>
            </Reveal>
          </div>

          {/* Cards Grid */}
          <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
            {/* Before Card */}
            <Reveal>
              <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900 aspect-[16/11]">
                <img
                  src={IMAGES.before}
                  alt="Headlight Before Upgrade"
                  className="h-full w-full object-cover brightness-[0.45] contrast-[0.8] grayscale opacity-70 transition-transform duration-500 group-hover:scale-102"
                />
                {/* Badge */}
                <div className="absolute left-4 top-4 rounded border border-white/10 bg-slate-950/80 px-2.5 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Before
                </div>
              </div>
            </Reveal>

            {/* After Card */}
            <Reveal delay={0.1}>
              <div className="group relative overflow-hidden rounded-2xl border border-[#E11D2E] bg-slate-900 shadow-[0_0_30px_rgba(225,29,46,0.25)] aspect-[16/11]">
                <img
                  src={IMAGES.after}
                  alt="Headlight After Upgrade"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-102"
                />
                {/* Badge */}
                <div className="absolute left-4 top-4 rounded bg-[#E11D2E] px-2.5 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_10px_rgba(225,29,46,0.5)]">
                  After
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t border-white/5 bg-slate-900 py-16">
        <Reveal className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-normal uppercase tracking-wider text-white sm:text-4xl">
            Upgrade Your Lighting System
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-sans text-slate-400">
            Get professional fitting done at our workshop in Nugegoda. Message us for compatibility details.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E11D2E] px-7 py-3.5 font-display text-base font-normal uppercase tracking-wider text-white shadow-[0_0_20px_rgba(225,29,46,0.4)] transition-transform hover:scale-[1.03] hover:bg-[#b81422]"
            >
              Book a Visit
            </Link>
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
