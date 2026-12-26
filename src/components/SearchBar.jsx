import { useRef } from 'react'
import { motion as Motion } from 'motion/react'

import {
  ArrowUpRight,
  Search,
  X,
} from 'lucide-react'

import {
  MAX_QUERY_LENGTH,
  isQueryTooLong,
} from '../lib/query.js'

const examples = [
  'Manthan Logistics',
  'Everline Foods',
  '100000',
]

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null)
  const tooLong = isQueryTooLong(value)

  function clearSearch() {
    onChange('')
    inputRef.current?.focus()
  }

  function selectExample(example) {
    onChange(example)
    inputRef.current?.focus()
  }

  return (
    <div role="search">
      <div
        className={`group flex min-w-0 items-center gap-3 rounded-2xl border bg-white px-4 shadow-soft transition-all duration-300 ${
          tooLong
            ? 'border-amber-500 focus-within:ring-4 focus-within:ring-amber-100'
            : 'border-slate-300 focus-within:border-brand-600 focus-within:shadow-card focus-within:ring-4 focus-within:ring-brand-100'
        }`}
      >
        <Search
          size={23}
          strokeWidth={1.8}
          className={`shrink-0 transition-colors ${
            tooLong
              ? 'text-amber-600'
              : 'text-slate-400 group-focus-within:text-brand-600'
          }`}
          aria-hidden="true"
        />

        <input
          id="company-search-input"
          ref={inputRef}
          type="search"
          aria-label="Search company name, former name or CIN"
          aria-invalid={tooLong}
          aria-describedby={
            tooLong ? 'query-limit-message' : undefined
          }
          value={value}
          onChange={event => onChange(event.target.value)}
          placeholder="Company name or CIN..."
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent py-4 text-base text-slate-900 outline-none placeholder:text-slate-500 sm:py-5"
        />

        <kbd
          aria-hidden="true"
          className="hidden shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs text-slate-500 sm:inline-flex"
        >
          {value ? 'Esc' : '/'}
        </kbd>

        {value && (
          <Motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={clearSearch}
            aria-label="Clear search"
            aria-keyshortcuts="Escape"
            title="Clear search"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={20} aria-hidden="true" />
          </Motion.button>
        )}
      </div>

      {tooLong && (
        <p
          id="query-limit-message"
          role="status"
          className="mt-2 break-words text-xs font-medium leading-relaxed text-amber-800"
        >
          Please shorten your search to {MAX_QUERY_LENGTH}{' '}
          characters or fewer.
          ({value.trim().length} characters entered)
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 sm:justify-center">
        <span className="mr-1 text-xs font-medium text-slate-500">
          Try searching:
        </span>

        {examples.map(example => (
          <Motion.button
            key={example}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => selectExample(example)}
            aria-pressed={value === example}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
              value === example
                ? 'border-brand-200 bg-brand-100 text-brand-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
            }`}
          >
            {example}

            <ArrowUpRight
              size={13}
              aria-hidden="true"
            />
          </Motion.button>
        ))}
      </div>
    </div>
  )
}