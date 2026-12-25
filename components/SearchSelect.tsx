"use client"

import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

export type Option = {
  value: string
  label: string
  /** Small text at the end of the row. */
  hint?: string
  /** Other words that find this option, in lower case without spaces or dashes. */
  words?: readonly string[]
}

/** Ignores case, accents, spaces and dashes, so "chr" finds "C-HR". */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .toLowerCase()

/** Matches that start with the typed text come first, then those that contain it, then those found by their other words. */
function search(options: readonly Option[], typed: string): readonly Option[] {
  const q = plain(typed)
  if (!q) return options
  const rank = (o: Option) => {
    const at = plain(o.label).indexOf(q)
    if (at >= 0) return at === 0 ? 0 : 1
    // From 3 letters, and "bikes" counts as "bike".
    return q.length > 2 && o.words?.some((w) => w.startsWith(q) || `${w}s` === q) ? 2 : 3
  }
  const ranked = options.map((o) => ({ o, r: rank(o) }))
  return [0, 1, 2].flatMap((r) => ranked.filter((x) => x.r === r).map((x) => x.o))
}

// Space kept free above the box when the page scrolls, for the fixed header and the label.
const TOP_ROOM = 112

/**
 * A dropdown you can type in to search. The list is about 5 rows tall and scrolls
 * inside itself. The `pinned` option stays at the bottom, even when nothing matches.
 */
export function SearchSelect({
  id,
  value,
  options,
  pinned,
  onPick,
  placeholder,
  disabled,
  numeric,
  inputClass,
  aria,
}: {
  id: string
  value: string
  options: readonly Option[]
  pinned: Option
  /** `typed` is what the customer had typed if nothing in the list matched it, else ''. */
  onPick: (value: string, typed: string) => void
  placeholder: string
  disabled?: boolean
  numeric?: boolean
  inputClass: string
  aria?: Record<string, unknown>
}) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  // null until the customer types, so opening the list shows every option.
  const [typed, setTyped] = useState<string | null>(null)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const touch = useRef(false)
  const picking = useRef(false)

  const matches = search(options, typed ?? '')
  const rows = [...matches, pinned]
  const selected = [...options, pinned].find((o) => o.value === value)

  function show() {
    if (open || disabled) return
    setTyped(null)
    setActive(Math.max(0, [...options, pinned].findIndex((o) => o.value === value)))
    setOpen(true)
    inputRef.current?.select()
  }

  function close() {
    setOpen(false)
    setTyped(null)
  }

  function pick(o: Option) {
    picking.current = true
    onPick(o.value, matches.length === 0 ? (typed ?? '').trim() : '')
    close()
    // Puts the phone keyboard away. Elsewhere the focus stays for the next Tab.
    if (touch.current) inputRef.current?.blur()
    picking.current = false
  }

  function onBlur() {
    if (picking.current || !open) return
    // Someone who types the full name and moves on has made their choice.
    const exact = typed ? options.find((o) => plain(o.label) === plain(typed)) : undefined
    if (exact) onPick(exact.value, '')
    close()
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) return show()
      setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length)
    } else if (e.key === 'Enter') {
      // Never sends the form from here.
      e.preventDefault()
      touch.current = false
      if (open) pick(rows[active])
      else show()
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      close()
    }
  }

  // Keep the highlighted row visible, clear of the pinned row that covers the bottom.
  useEffect(() => {
    const list = listRef.current
    const row = list?.children[active] as HTMLElement | undefined
    if (!open || !list || !row || active === list.children.length - 1) return
    const room = list.clientHeight - (list.lastElementChild as HTMLElement).offsetHeight
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + room) list.scrollTop = row.offsetTop + row.offsetHeight - room
  }, [open, active, typed])

  // Scroll the page if the list would end below the screen or behind the phone keyboard.
  useEffect(() => {
    if (!open) return
    const view = window.visualViewport
    const fit = () => {
      if (!listRef.current || !inputRef.current) return
      const bottom = view ? view.offsetTop + view.height : window.innerHeight
      const over = listRef.current.getBoundingClientRect().bottom + 12 - bottom
      const room = inputRef.current.getBoundingClientRect().top - (view?.offsetTop ?? 0) - TOP_ROOM
      if (over > 0 && room > 0) window.scrollBy({ top: Math.min(over, room), behavior: 'instant' })
    }
    fit()
    view?.addEventListener('resize', fit)
    return () => view?.removeEventListener('resize', fit)
  }, [open])

  return (
    <div className="relative">
      <input
        ref={inputRef}
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-required="true"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        inputMode={numeric ? 'numeric' : undefined}
        enterKeyHint="done"
        disabled={disabled}
        placeholder={open && selected ? selected.label : placeholder}
        value={typed ?? selected?.label ?? ''}
        onPointerDown={(e) => (touch.current = e.pointerType !== 'mouse')}
        onClick={show}
        onChange={(e) => {
          setTyped(e.target.value)
          setActive(0)
          setOpen(true)
        }}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        className={`${inputClass} truncate pr-10 disabled:cursor-not-allowed disabled:opacity-50`}
        {...aria}
      />
      <ChevronDown
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
      />
      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Choices"
          // Keeps the focus in the box while the list is clicked or scrolled.
          onMouseDown={(e) => e.preventDefault()}
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-60 overflow-y-auto overscroll-contain rounded-md border border-white/20 bg-slate-950 font-sans text-base text-white shadow-2xl"
        >
          {rows.map((o, i) => {
            const last = i === rows.length - 1
            return (
              <li
                key={o.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={o.value === value}
                onPointerDown={(e) => (touch.current = e.pointerType !== 'mouse')}
                onPointerMove={(e) => e.pointerType === 'mouse' && setActive(i)}
                onClick={() => pick(o)}
                className={`flex min-h-11 cursor-pointer items-center px-3 py-2 ${last ? 'sticky bottom-0 border-t border-white/20' : ''} ${
                  i === active ? 'bg-slate-800' : 'bg-slate-950'
                } ${o.value === value ? 'font-semibold' : ''}`}
              >
                <span className="min-w-0 break-words">{o.label}</span>
                {o.hint && <span className="ml-auto max-w-[55%] shrink-0 pl-3 text-right text-xs font-normal text-slate-400">{o.hint}</span>}
                {o.value === value && (
                  <span aria-hidden="true" className={`${o.hint ? '' : 'ml-auto'} pl-2 text-[#E11D2E]`}>
                    ✓
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
      <span role="status" className="sr-only">
        {open && typed ? (matches.length === 0 ? `No match. ${pinned.label} is available.` : `${matches.length} found`) : ''}
      </span>
    </div>
  )
}
