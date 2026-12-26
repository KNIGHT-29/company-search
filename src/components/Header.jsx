import {
  Building2,
  Database,
  Search,
} from 'lucide-react'

export default function Header({ onSearch }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-soft">
            <Building2
              size={22}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Company Search
            </p>

            <p className="hidden text-xs text-slate-500 sm:block">
              Corporate directory
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onSearch}
            aria-label="Focus company search"
            aria-keyshortcuts="/"
            className="inline-flex size-11 items-center justify-center gap-2 rounded-xl text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700 sm:w-auto sm:px-4"
          >
            <Search size={18} aria-hidden="true" />

            <span className="hidden text-sm font-medium sm:block">
              Search
            </span>
          </button>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-2 sm:px-3">
            <Database
              size={13}
              className="hidden text-slate-500 sm:block"
              aria-hidden="true"
            />

            <span className="text-xs font-medium text-slate-600">
              Sample data
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}