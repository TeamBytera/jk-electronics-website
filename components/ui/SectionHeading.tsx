import React from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, subtitle, className = '' }: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D2E] block">
          — {eyebrow} —
        </span>
      )}
      <h2 className="mt-3 font-display text-4xl font-normal uppercase tracking-wider text-white sm:text-5xl md:text-6xl leading-none">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}
