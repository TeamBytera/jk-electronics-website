import React from 'react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex min-w-0 items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <img
        src="/images/logo.png"
        alt="JK"
        className="h-8 w-auto shrink-0 object-contain min-[380px]:h-9 sm:h-11"
      />
      <div className="flex min-w-0 flex-col">
        <span className="font-display text-[clamp(1rem,5.4vw,1.25rem)] font-normal uppercase tracking-wider text-white leading-none sm:text-2xl">
          Electronics
        </span>
        <span className="mt-1 whitespace-nowrap font-sans max-[359px]:hidden text-[0.5rem] font-bold uppercase tracking-[0.12em] text-[#E11D2E] leading-none sm:text-[0.625rem] sm:tracking-[0.16em]">
          Auto Lighting & Sound
        </span>
      </div>
    </div>
  )
}


