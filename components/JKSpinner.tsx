type Size = 'sm' | 'md' | 'lg'

const BOX: Record<Size, string> = { sm: 'h-5 w-5', md: 'h-14 w-14', lg: 'h-24 w-24' }
const STROKE: Record<Size, number> = { sm: 5, md: 3, lg: 2.5 }

// JK Electronics loading spinner: a turning arc around the JK letters from the
// logo. The arc is brand red, except in `sm` (inside buttons), which is the arc
// only and takes the text colour. With reduced motion it fades slowly instead.
// The same component is in jk-electronics-admin (components/jk-spinner.tsx).
export function JKSpinner({
  size = 'md',
  label = 'Loading',
  className = '',
}: {
  size?: Size
  /** Read out by screen readers. Pass null where visible text already says it. */
  label?: string | null
  className?: string
}) {
  const art = (
    <span aria-hidden="true" className="relative block h-full w-full">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        strokeWidth={STROKE[size]}
        className={`h-full w-full animate-spin motion-reduce:animate-[pulse_3s_ease-in-out_infinite] ${size === 'sm' ? '' : 'text-[#E11D2E]'}`}
      >
        <circle cx="24" cy="24" r="21" stroke="currentColor" strokeOpacity="0.2" />
        <path d="M24 3a21 21 0 0 1 21 21" stroke="currentColor" strokeLinecap="round" />
      </svg>
      {size !== 'sm' && (
        <svg viewBox="100 170 696 510" fill="currentColor" className="absolute inset-0 m-auto w-1/2 text-[#E11D2E]">
          <path d="M134 178H340V249H294V520C294 622 240 671 140 671L111 665V593C160 610 181 580 181 520V249H134Z" />
          <path d="M367 178H540V249H510V337L611 249H572V178H754V249H722L643 317L753 489H785V560H572V489H609L550 397L510 431V489H540V560H367V489H397V249H367Z" />
        </svg>
      )}
    </span>
  )
  const box = `inline-block shrink-0 ${BOX[size]} ${className}`
  if (label === null) return <span className={box}>{art}</span>
  return (
    <span role="status" className={box}>
      {art}
      <span className="sr-only">{label}</span>
    </span>
  )
}
