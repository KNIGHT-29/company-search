import { useEffect, useId, useRef } from 'react'
import { motion as Motion } from 'motion/react'
import { SlidersHorizontal, X } from 'lucide-react'

const statusColors = {
  Active: 'bg-emerald-500',
  Amalgamated: 'bg-blue-500',
  'Strike Off': 'bg-red-500',
  'Under Liquidation': 'bg-amber-500',
}

function FilterGroup({
  title,
  group,
  options,
  selected,
  counts,
  onToggle,
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-sm font-semibold text-slate-900">
        {title}
      </legend>

      <div className="space-y-1">
        {options.map(option => {
          const checked = selected.includes(option)
          const count = counts.get(option) ?? 0

          return (
            <label
              key={option}
              className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 transition-colors ${
                checked
                  ? 'bg-brand-50'
                  : 'hover:bg-slate-50'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(group, option)}
                className="size-4 shrink-0 cursor-pointer rounded accent-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              />

              {group === 'statuses' && (
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${
                    statusColors[option] ?? 'bg-slate-400'
                  }`}
                />
              )}

              <span
                className={`min-w-0 flex-1 text-sm ${
                  checked
                    ? 'font-medium text-brand-700'
                    : 'text-slate-600'
                }`}
              >
                {option}
              </span>

              <span
                className={`rounded-md px-2 py-0.5 text-xs font-medium tabular-nums ${
                  checked
                    ? 'bg-brand-100 text-brand-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function FilterPanel({
  options,
  filters,
  counts,
  onToggle,
}) {
  return (
    <div className="space-y-5">
      <FilterGroup
        title="Company status"
        group="statuses"
        options={options.statuses}
        selected={filters.statuses}
        counts={counts.statuses}
        onToggle={onToggle}
      />

      <div className="border-t border-slate-200" />

      <FilterGroup
        title="Registered state"
        group="states"
        options={options.states}
        selected={filters.states}
        counts={counts.states}
        onToggle={onToggle}
      />
    </div>
  )
}

export function ActiveFilters({
  filters,
  onToggle,
  onReset,
}) {
  const selections = [
    ...filters.statuses.map(value => ({
      group: 'statuses',
      value,
    })),
    ...filters.states.map(value => ({
      group: 'states',
      value,
    })),
  ]

  if (selections.length === 0) {
    return null
  }

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {selections.map(({ group, value }) => (
        <Motion.button
          key={`${group}-${value}`}
          type="button"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onToggle(group, value)}
          aria-label={`Remove filter: ${value}`}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700 transition-colors hover:bg-brand-100"
        >
          {value}
          <X size={13} aria-hidden="true" />
        </Motion.button>
      ))}

      <button
        type="button"
        onClick={onReset}
        className="min-h-10 px-2 text-xs font-medium text-slate-500 transition-colors hover:text-brand-700"
      >
        Clear all
      </button>
    </div>
  )
}

export function MobileFilters({
  options,
  filters,
  counts,
  onToggle,
  onReset,
  resultCount,
}) {
  const dialogRef = useRef(null)
  const headingId = useId()

  const selectedCount =
    filters.states.length + filters.statuses.length

  function openFilters() {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal()
    }
  }

  function closeFilters() {
    dialogRef.current?.close()
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')

    function handleResize(event) {
      if (event.matches && dialogRef.current?.open) {
        dialogRef.current.close()
      }
    }

    desktop.addEventListener('change', handleResize)

    return () => {
      desktop.removeEventListener('change', handleResize)
    }
  }, [])

  return (
    <div className="lg:hidden">
      <Motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={openFilters}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-soft transition-colors hover:border-brand-200"
      >
        <SlidersHorizontal size={17} aria-hidden="true" />
        Filters

        {selectedCount > 0 && (
          <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">
            {selectedCount}
          </span>
        )}
      </Motion.button>

      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        onClick={event => {
          if (event.target === event.currentTarget) {
            closeFilters()
          }
        }}
        className="filter-sheet fixed inset-x-0 bottom-0 top-auto m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border-0 bg-white p-0 shadow-elevated backdrop:bg-slate-900/50"
      >
        <div>
          <div className="sticky top-0 z-10 border-b border-slate-200 bg-white px-5 py-4">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />

            <div className="flex items-center justify-between">
              <h2
                id={headingId}
                className="text-lg font-semibold text-slate-900"
              >
                Filter companies
              </h2>

              <button
                type="button"
                onClick={closeFilters}
                aria-label="Close filters"
                className="flex size-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="p-5">
            <FilterPanel
              options={options}
              filters={filters}
              counts={counts}
              onToggle={onToggle}
            />
          </div>

          <div className="sticky bottom-0 flex gap-3 border-t border-slate-200 bg-white px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={onReset}
              className="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={closeFilters}
              className="min-h-11 flex-1 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Show {resultCount} companies
            </button>
          </div>
        </div>
      </dialog>
    </div>
  )
}