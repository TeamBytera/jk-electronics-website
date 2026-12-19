import React from 'react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/logo.png"
        alt="JK"
        className="h-11 w-auto object-contain"
      />
      <div className="flex flex-col">
        <span className="font-display text-2xl font-normal uppercase tracking-wider text-white leading-none">
          Electronics
        </span>
        <span className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#E11D2E] leading-none">
          Auto Lighting & Sound
        </span>
      </div>
    </div>
  )
}


