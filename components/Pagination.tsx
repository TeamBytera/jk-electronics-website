/**
 * Page numbers to show, with null for a gap: 1 2 3 4 … 10, 1 … 4 5 6 … 10, 1 … 7 8 9 10.
 * A gap always stands for at least two pages.
 */
function pageList(current: number, total: number): (number | null)[] {
  if (total <= 6) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, 4, null, total]
  if (current >= total - 2) return [1, null, total - 3, total - 2, total - 1, total]
  const before = current === 4 ? [2] : [null]
  const after = current === total - 3 ? [total - 1] : [null]
  return [1, ...before, current - 1, current, current + 1, ...after, total]
}

type Props = {
  /** Names the control for screen readers, e.g. "Product pages". */
  label: string
  page: number
  totalPages: number
  onPage: (page: number) => void
}

const button =
  'flex h-10 min-w-8 items-center justify-center rounded-lg border px-2 font-display text-sm font-normal tracking-wider transition disabled:cursor-not-allowed sm:min-w-10 sm:px-3'
const plain = 'border-white/10 bg-slate-900 text-slate-300 enabled:hover:border-[#E11D2E] enabled:hover:text-white disabled:opacity-40'
const selected = 'border-[#E11D2E] bg-[#E11D2E] text-white shadow-[0_0_15px_rgba(225,29,46,0.35)]'

/** Previous, page numbers and Next. Shows nothing when everything fits on one page. */
export function Pagination({ label, page, totalPages, onPage }: Props) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label={label} className="mt-6 flex items-center justify-center gap-1 sm:gap-2">
      <button type="button" disabled={page <= 1} onClick={() => onPage(page - 1)} className={`${button} ${plain}`}>
        <span aria-hidden="true">‹</span>
        <span className="sr-only sm:not-sr-only sm:ml-1.5">Previous</span>
      </button>
      {pageList(page, totalPages).map((n, i) =>
        n === null ? (
          <span key={`gap-${String(i)}`} aria-hidden="true" className="text-slate-400 sm:px-1">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            aria-label={n === totalPages ? `Page ${String(n)}, last page` : `Page ${String(n)}`}
            aria-current={n === page ? 'page' : undefined}
            onClick={() => n !== page && onPage(n)}
            className={`${button} ${n === page ? selected : plain}`}
          >
            {n}
          </button>
        ),
      )}
      <button type="button" disabled={page >= totalPages} onClick={() => onPage(page + 1)} className={`${button} ${plain}`}>
        <span className="sr-only sm:not-sr-only sm:mr-1.5">Next</span>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  )
}
