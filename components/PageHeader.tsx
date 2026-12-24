import React from 'react'
import { Breadcrumbs } from './Breadcrumbs'
import { Reveal } from '@/components/ui/Reveal'

interface PageHeaderProps {
  /** Name of the page in the breadcrumb, as in the menu. */
  crumb: string
  eyebrow: string
  title: string
  subtitle: string
  image: string
}

export function PageHeader({ crumb, eyebrow, title, subtitle, image }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-slate-950 pt-32 pb-24">
      {/* Background image with parallax-like styling and custom dark overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover opacity-25 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: crumb }]} />
        <div className="mt-6 max-w-3xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E11D2E]">
              — {eyebrow}
            </span>
            <h1 className="mt-3 font-display text-5xl font-normal uppercase leading-[0.95] tracking-wider text-white sm:text-6xl md:text-7xl">
              {title}
            </h1>
            <p className="mt-6 font-sans text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtitle}
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
