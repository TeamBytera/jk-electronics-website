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

/** Choices for the number of items on a page. The portal's bookings API allows at most 50. */
const PAGE_SIZES = [12, 24, 48]

/** The page size in an address, or the list's own default when it is missing or not a choice. */
export function readPageSize(value: string | null, fallback: number): number {
  return PAGE_SIZES.find((size) => String(size) === value) ?? fallback
}

type Props = {
  /** Names the control for screen readers, e.g. "Product pages". */
  label: string
  page: number
  pageSize: number
  /** Items in the whole list, on all pages. */
  total: number
  onPage: (page: number) => void
  /** Should also go back to page 1. */
  onPageSize: (size: number) => void
}

const button =
  'flex h-10 min-w-8 items-center justify-center rounded-lg border px-2 font-display text-sm font-normal tracking-wider transition disabled:cursor-not-allowed sm:min-w-10 sm:px-3'
const plain = 'border-white/10 bg-slate-900 text-slate-300 enabled:hover:border-[#E11D2E] enabled:hover:text-white disabled:opacity-40'
const selected = 'border-[#E11D2E] bg-[#E11D2E] text-white shadow-[0_0_15px_rgba(225,29,46,0.35)]'

/**
 * Below a list: items per page on the left; Previous, page numbers and Next on
 * the right. Shows nothing when the list fits on the smallest page. The size
 * choice stays when a larger page holds everything, so it can be changed back.
 */
export function Pagination({ label, page, pageSize, total, onPage, onPageSize }: Props) {
  if (total <= Math.min(...PAGE_SIZES)) return null
  const totalPages = Math.ceil(total / pageSize)
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 font-sans text-sm text-slate-400">
        Per page
        <select
          value={pageSize}
          onChange={(e) => onPageSize(Number(e.target.value))}
          className="h-10 rounded-lg border border-white/10 bg-slate-900 px-2 font-display text-sm font-normal tracking-wider text-slate-200 focus:outline-none focus:ring-1 focus:border-[#E11D2E] focus:ring-[#E11D2E] disabled:opacity-40"
        >
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>
      {totalPages > 1 && (
        <nav aria-label={label} className="ml-auto flex items-center gap-1 sm:gap-2">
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
      )}
    </div>
  )
}
