"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Award,
} from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { SERVICES, IMAGES, WHATSAPP_LINK } from '../data/site'
import { productHref, useCatalog, type CatalogSnapshot } from '@/lib/products-api'
import { WhatsAppCTAButton } from './WhatsAppChat'
import { NewYearGreeting } from './NewYear'
import styles from './HomeHero.module.css'

const FEATURED_SERVICES = SERVICES.slice(0, 3)

const HERO_ALT =
  'White car with bright LED headlights, a headlight and a tail light being repaired, and Philips headlight bulbs'

// Each hero photo comes in these widths (hero-scene-960.webp and so on), so
// phones get a small file and large or high-density screens a sharp one.
const HERO_WIDTHS = [960, 1280, 1920, 2560, 3600]
const heroSrcSet = (src: string) =>
  HERO_WIDTHS.map((w) => `${src.replace('-1920.webp', `-${w}.webp`)} ${w}w`).join(', ')
// How wide the whole photo is drawn, cropped parts included. Keep in step with
// HomeHero.module.css.
const HERO_SIZES = '(min-width: 96rem) 92vw, (min-width: 80rem) max(48vw, 165vh), 100vw'

const TRUST = [
  {
    icon: Award,
    label: 'Genuine Philips Parts',
  },
  {
    icon: ShieldCheck,
    label: 'Expert Fitting',
  },
  {
    icon: Clock,
    label: 'Same-Day Service',
  },
]

const PAYMENT_IMAGES = [
  { src: '/images/koko pay.webp', alt: 'Koko instalments accepted' },
  { src: '/images/mintpay.jpg', alt: 'Mintpay instalments accepted' },
  { src: '/images/card payment 2.png', alt: 'Card payments accepted' }
]

export function Home({ snapshot }: { snapshot: CatalogSnapshot | null }) {
  const catalog = useCatalog(snapshot)
  // The first three in the owner's chosen order (sort order in the portal).
  const featuredProducts = catalog.state === 'ready' ? catalog.data.products.slice(0, 3) : []
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % PAYMENT_IMAGES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-950">
        <div className={styles.scene}>
          {/* One photo per theme; CSS shows the matching one. Lazy, so the
              browser never downloads the hidden one. */}
          <img
            sizes={HERO_SIZES}
            srcSet={heroSrcSet(IMAGES.hero)}
            src={IMAGES.hero}
            alt={HERO_ALT}
            className={styles.darkPhoto}
            loading="lazy"
            fetchPriority="high"
          />
          <img
            sizes={HERO_SIZES}
            srcSet={heroSrcSet(IMAGES.heroLight)}
            src={IMAGES.heroLight}
            alt={HERO_ALT}
            className={styles.lightPhoto}
            loading="lazy"
            fetchPriority="high"
          />
        </div>

        <div className={`relative mx-auto w-full max-w-page px-4 pb-20 sm:px-6 lg:px-8 ${styles.content}`}>
          <div className="max-w-2xl">
            <NewYearGreeting />
            <motion.span
              initial={{
                opacity: 0,
                y: 14,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D2E]"
            >
              Nugegoda · Automotive Lighting &amp; Sound
            </motion.span>

            <motion.h1
              initial={{
                opacity: 0,
                y: 22,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.1,
              }}
              className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-wider text-white sm:text-5xl md:text-6xl"
            >
              Upgrade Your Drive with{' '}
              <span className="text-[#E11D2E] shadow-[#E11D2E]/40 drop-shadow-[0_0_15px_rgba(225,29,46,0.6)]">
                Custom Lighting
              </span>{' '}
              &amp; Sound
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 22,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              Headlight repairs, LED &amp; projector upgrades, custom lighting
              and horn systems — professionally fitted with genuine parts. Make
              your ride brighter, louder and bolder.
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 22,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.3,
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/book"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#E11D2E] px-7 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-[1.03] hover:bg-[#b81422] shadow-[0_0_20px_rgba(225,29,46,0.5)]"
              >
                Book a Visit
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-white bg-slate-900 px-[calc(1.75rem-2px)] py-[calc(1rem-2px)] font-sans text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-[1.03] hover:bg-white hover:text-slate-900"
              >
                View Services
              </Link>
              <WhatsAppCTAButton text="Chat on WhatsApp" className="!px-7 !py-4 font-sans !font-bold" />
            </motion.div>

            <motion.ul
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.45,
              }}
              className="mt-12 flex flex-wrap gap-x-6 gap-y-3"
            >
              {TRUST.map((t) => (
                <li
                  key={t.label}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-300"
                >
                  <t.icon className="h-4 w-4 text-[#E11D2E]" />
                  {t.label}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E11D2E] to-transparent" />
      </section>

      {/* ── Key Services ─────────────────────────────────── */}
      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Built for Headlights, Horns & Custom Mods"
            subtitle="From simple bulb swaps to full custom lighting builds — everything your vehicle needs to see and be heard."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {FEATURED_SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.1} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 transition-all hover:border-[#E11D2E]/50">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#E11D2E] text-white shadow-[0_0_15px_rgba(225,29,46,0.6)]">
                      <service.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-normal uppercase tracking-wider text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-wider text-[#E11D2E] transition-colors hover:text-white"
            >
              See All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Featured Products ────────────────────────────── */}
      <section className="border-y border-white/10 bg-slate-900 py-20 sm:py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="In Store Now"
            title="Featured Products"
            subtitle="Quality headlights, bulbs and horn systems ready for your vehicle."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, i) => (
              <Reveal key={product.slug} delay={i * 0.1} className="h-full">
                <Link href={productHref(product.slug)} className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950 transition-all hover:border-[#E11D2E]/50">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    )}
                    <span className="absolute right-3 top-3 rounded-full bg-[#25D366]/20 px-3 py-1 text-xs font-semibold text-[#4ade80] ring-1 ring-inset ring-[#25D366]/40">
                      {product.availability}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E11D2E]">
                      {product.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-normal uppercase tracking-wider text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {product.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3 font-sans text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
            >
              Browse Inventory
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Payment Banner Slideshow ───────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 text-center">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#E11D2E]">
              {"// "}Payment Options
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal uppercase tracking-wider text-white sm:text-4xl">
              We Accept
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-sans text-sm text-slate-400">
              Pay by card, or split your bill into easy instalments with Koko and Mintpay.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900 shadow-2xl">
            <div className="relative w-full aspect-[2.35/1] min-h-[150px] sm:min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 h-full w-full"
                >
                  <img
                    src={PAYMENT_IMAGES[currentSlide].src}
                    alt={PAYMENT_IMAGES[currentSlide].alt}
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dots Navigation */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 z-10">
                {PAYMENT_IMAGES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                      currentSlide === index ? 'bg-[#E11D2E] scale-125' : 'bg-white/50 hover:bg-white'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Specialized Services & Capabilities Tags Section (SEO & Scope) ── */}
      <section className="border-t border-white/5 bg-slate-950 py-16 sm:py-20">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-[#E11D2E]">
                {"// "}Complete Capabilities
              </span>
              <h2 className="mt-2 font-display text-3xl font-normal uppercase tracking-wider text-white sm:text-4xl">
                OUR SPECIALIZED LIGHTING SERVICES
              </h2>
              <p className="mx-auto mt-3 max-w-2xl font-sans text-sm text-slate-400">
                From high-end European modifications to routine fuse box wiring upgrades, we provide professional lighting and sound installations for all cars, SUVs, vans, and jeeps.
              </p>
            </div>
          </Reveal>

          {/* Styled Tag Cloud Grid */}
          <div className="mt-10">
            <Reveal delay={0.1}>
              <div className="flex flex-wrap justify-center gap-2.5">
                {[
                  "Headlight Bulbs Replacement",
                  "Daytime Running Light Repairing",
                  "Fog Lamp Repairing",
                  "Fog Light Replacement",
                  "Spoiler Light Repairing",
                  "DRL Repairing",
                  "Horn Replacement",
                  "All Vehicle Tail Lamp Repairing",
                  "Vehicle modifications",
                  "LED Lights system",
                  "Vehicles wiring works",
                  "Car Lights",
                  "Car Headlights",
                  "Car Hood lights",
                  "SUV Headlight replacement",
                  "Audi Headlights",
                  "BMW Headlights",
                  "KIA Headlights",
                  "Hyundai Headlights",
                  "Xenon Headlights",
                  "LED Xenon Headlights",
                  "Relay",
                  "Fuse",
                  "Fuse Holders",
                  "Electronics repair center",
                  "Car/Van/Jeep/SUV & all vehicles lighting services"
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-lg border border-white/5 bg-slate-900/60 px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider text-slate-300 hover:border-[#E11D2E]/30 hover:text-white transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA Section ───────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
        <div className="absolute inset-0">
          <img
            src={IMAGES.taillight}
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-slate-950/85" />
        </div>
        <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-normal uppercase leading-tight tracking-widest text-white sm:text-6xl">
            Ready to Light Up Your Ride?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
            Message us on WhatsApp for a quick quote or drop by the shop in
            Wijerama, Nugegoda.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E11D2E] px-7 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-[1.03] hover:bg-[#b81422] shadow-[0_0_20px_rgba(225,29,46,0.4)]"
            >
              Book a Visit
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-7 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-[1.03] shadow-[0_0_20px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-7 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
            >
              <CheckCircle2 className="h-5 w-5" />
              Visit / Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
