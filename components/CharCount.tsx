/** From this share of the limit on, the counter warns that the limit is near. */
const NEAR_LIMIT = 0.9

/**
 * "25/100" under a text field. Turns amber near the limit, always with words as
 * well, so it never relies on colour alone. The field itself stops at the limit.
 * Point the field's aria-describedby at `id`.
 * `quiet` shows it only near the limit, for fields that rarely get long.
 */
export function CharCount({ id, length, max, quiet = false }: { id: string; length: number; max: number; quiet?: boolean }) {
  const full = length >= max
  const near = length >= Math.ceil(max * NEAR_LIMIT)
  const hidden = quiet && !near
  return (
    <span
      className={`${hidden ? 'sr-only' : 'mt-1 block'} text-right font-sans text-xs normal-case tabular-nums tracking-normal ${near ? 'text-amber-300' : 'text-slate-400'} ${full ? 'font-semibold' : 'font-normal'}`}
    >
      {!hidden && (
        <span id={id}>
          {length}/{max}
          <span className="sr-only"> characters</span>
          {full ? ' · limit reached' : near ? ` · ${max - length} left` : ''}
        </span>
      )}
      {/* Read once by screen readers when it changes, not on every key press. */}
      <span className="sr-only" aria-live="polite">
        {full ? 'Character limit reached.' : near ? 'Close to the character limit.' : ''}
      </span>
    </span>
  )
}
