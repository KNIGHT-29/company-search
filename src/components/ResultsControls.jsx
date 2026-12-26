import {
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'capital-high', label: 'Capital: high to low' },
  { value: 'capital-low', label: 'Capital: low to high' },
]

export function SortControl({ value, onChange }) {
  return (
    <label className="relative flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white pl-3 shadow-soft transition-colors focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-100">
      <ArrowUpDown
        size={15}
        className="shrink-0 text-slate-500"
        aria-hidden="true"
      />

      <span className="sr-only">Sort company results</span>

      <select
        value={value}
        onChange={event => onChange(event.target.value)}
        className="min-h-11 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent py-2 pl-1 pr-9 text-sm font-medium text-slate-700 outline-none"
      >
        {sortOptions.map(option => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 text-slate-500"
        aria-hidden="true"
      />
    </label>
  )
}

function getVisiblePages(page, pageCount) {
  return [...new Set([
    1,
    page - 1,
    page,
    page + 1,
    pageCount,
  ])]
    .filter(number => number >= 1 && number <= pageCount)
    .sort((a, b) => a - b)
}

export function Pagination({ pagination, onChange }) {
  const {
    page,
    pageCount,
    total,
    start,
    end,
  } = pagination

  if (total === 0) {
    return null
  }

  const pages = getVisiblePages(page, pageCount)

  return (
    <nav
      aria-label="Search result pagination"
      className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:flex-row"
    >
      <p className="text-center text-xs text-slate-500 sm:text-left sm:text-sm">
        Showing{' '}

        <span className="font-semibold text-slate-900">
          {start}–{end}
        </span>

        {' '}of{' '}

        <span className="font-semibold text-slate-900">
          {total}
        </span>
      </p>

      {pageCount > 1 && (
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => onChange(page - 1)}
            aria-label="Previous page"
            className="flex size-11 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-brand-200 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="hidden items-center gap-1 sm:flex">
            {pages.map((number, index) => (
              <div
                key={number}
                className="flex items-center gap-1"
              >
                {index > 0 &&
                  number - pages[index - 1] > 1 && (
                    <span className="px-1 text-sm text-slate-400">
                      …
                    </span>
                  )}

                <button
                  type="button"
                  onClick={() => onChange(number)}
                  aria-label={`Page ${number}`}
                  aria-current={
                    page === number ? 'page' : undefined
                  }
                  className={`flex size-10 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    page === number
                      ? 'bg-brand-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {number}
                </button>
              </div>
            ))}
          </div>

          <span className="px-3 text-sm font-medium tabular-nums text-slate-600 sm:hidden">
            {page} / {pageCount}
          </span>

          <button
            type="button"
            disabled={page === pageCount}
            onClick={() => onChange(page + 1)}
            aria-label="Next page"
            className="flex size-11 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-brand-200 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </nav>
  )
}