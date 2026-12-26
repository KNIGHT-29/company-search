import {
  lazy,
  Suspense,
  useMemo,
  useRef,
  useState,
} from 'react'
import Footer from './components/Footer.jsx'
import {
  SortControl,
  Pagination,
} from './components/ResultsControls.jsx'
import SearchSuggestions from './components/SearchSuggestions.jsx'
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts.js'
import {
  createCompanySuggestions,
} from './lib/suggestions.js'
import { isQueryTooLong } from './lib/query.js'
import {
  sortResults,
  paginateResults,
} from './lib/results.js'
import {
  motion as Motion,
  AnimatePresence,
} from 'motion/react'
import {
  SearchX,
  SlidersHorizontal,
} from 'lucide-react'

import Header from './components/Header.jsx'
import SearchHero from './components/SearchHero.jsx'
import CompanyCard from './components/CompanyCard.jsx'

import {
  FilterPanel,
  ActiveFilters,
  MobileFilters,
} from './components/FilterPanel.jsx'

import companies from './data/companies.json'
import { createCompanySearch } from './lib/search.js'

import {
  EMPTY_FILTERS,
  getFilterOptions,
  toggleValue,
  applyFilters,
  getFacetCounts,
} from './lib/filters.js'
const CompanyDrawer = lazy(
  () => import('./components/CompanyDrawer.jsx')
)
const searchCompanies = createCompanySearch(companies)
const filterOptions = getFilterOptions(companies)
const suggestCompanies = createCompanySuggestions(companies)
export default function App() {
  const [query, setQuery] = useState('')
  const queryTooLong = isQueryTooLong(query)
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [sortBy, setSortBy] = useState('relevance')
  const [page, setPage] = useState(1)

  const resultsRef = useRef(null)

  const searchResults = useMemo(
    () => searchCompanies(query),
    [query]
  )
  const suggestions = useMemo(
  () =>
    searchResults.length === 0
      ? suggestCompanies(query)
      : [],
  [query, searchResults]
)

  const results = useMemo(
    () => applyFilters(searchResults, filters),
    [searchResults, filters]
  )

  const counts = useMemo(
    () => getFacetCounts(searchResults, filters),
    [searchResults, filters]
  )
  const sortedResults = useMemo(
  () => sortResults(results, sortBy),
  [results, sortBy]
)

const pagination = useMemo(
  () => paginateResults(sortedResults, page, 12),
  [sortedResults, page]
)

  const activeFilterCount =
    filters.states.length + filters.statuses.length

  const hiddenByFilters =
    searchResults.length > 0 &&
    results.length === 0 &&
    activeFilterCount > 0

  function handleQueryChange(value) {
  setQuery(value)
  setPage(1)
}

function handleToggle(group, value) {
  setFilters(current => ({
    ...current,
    [group]: toggleValue(current[group], value),
  }))

  setPage(1)
}

function resetFilters() {
  setFilters(EMPTY_FILTERS)
  setPage(1)
}

function handleSortChange(value) {
  setSortBy(value)
  setPage(1)
}

function handlePageChange(value) {
  setPage(value)

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  resultsRef.current?.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}

function focusSearch() {
  const input = document.getElementById(
    'company-search-input'
  )

  if (input) {
    input.scrollIntoView({
      behavior: 'auto',
      block: 'center',
    })

    input.focus({ preventScroll: true })
  }
}
useKeyboardShortcuts({
  query,
  onQueryChange: handleQueryChange,
  onFocusSearch: focusSearch,
})
  return (
  <div className="min-h-screen bg-canvas">
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-3 focus:text-white"
    >
      Skip to main content
    </a>

    <Header onSearch={focusSearch} />

      <main id="main-content"
  tabIndex={-1}
  className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <SearchHero
  query={query}
  onQueryChange={handleQueryChange}
/>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

          {/* Desktop filters */}

          <aside 
          aria-label="Company filters"
          className="hidden lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal
                    size={18}
                    className="text-brand-600"
                    aria-hidden="true"
                  />

                  <h2 className="font-semibold text-slate-900">
                    Filters
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={resetFilters}
                  disabled={activeFilterCount === 0}
                  className="min-h-9 text-xs font-medium text-brand-700 transition-colors hover:text-brand-900 disabled:cursor-default disabled:text-slate-400"
                >
                  Reset all
                </button>
              </div>

              <div className="my-4 border-t border-slate-200" />

              <FilterPanel
                options={filterOptions}
                filters={filters}
                counts={counts}
                onToggle={handleToggle}
              />
            </div>
          </aside>

          {/* Search results */}

          <section
  ref={resultsRef}
  className="min-w-0 scroll-mt-20"
>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                  {query.trim()
                    ? 'Search results'
                    : 'Browse companies'}
                </h2>

                <p
                  aria-live="polite"
                  className="mt-1 text-sm text-slate-500"
                >
                  <span className="font-semibold tabular-nums text-brand-700">
                    {results.length}
                  </span>{' '}
                  {results.length === 1
                    ? 'company'
                    : 'companies'} found

                  {activeFilterCount > 0 &&
                    results.length !== searchResults.length && (
                      <span>
                        {' '}of {searchResults.length} matches
                      </span>
                    )}
                </p>
              </div>

              <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
  <SortControl
    value={sortBy}
    onChange={handleSortChange}
  />

  <MobileFilters
    options={filterOptions}
    filters={filters}
    counts={counts}
    onToggle={handleToggle}
    onReset={resetFilters}
    resultCount={results.length}
  />
</div>
            </div>

            <ActiveFilters
              filters={filters}
              onToggle={handleToggle}
              onReset={resetFilters}
            />

            {/* Empty state */}

            {results.length === 0 && (
              <Motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-soft"
              >
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  {hiddenByFilters ? (
                    <SlidersHorizontal
                      size={26}
                      aria-hidden="true"
                    />
                  ) : (
                    <SearchX size={26} aria-hidden="true" />
                  )}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">
  {queryTooLong
    ? 'Search query is too long'
    : hiddenByFilters
      ? 'No companies match these filters'
      : 'No companies found'}
</h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
  {queryTooLong
    ? 'Enter a shorter company name or CIN to continue searching.'
    : hiddenByFilters
      ? `Your search has ${searchResults.length} matching companies, but your selected filters are hiding them.`
      : 'Try a different company name or CIN.'}
</p>
                {!hiddenByFilters && suggestions.length > 0 && (
  <SearchSuggestions
    suggestions={suggestions}
    onSelect={value => {
      handleQueryChange(value)
      focusSearch()
    }}
  />
)}

                <button
                  type="button"
                  onClick={
                    hiddenByFilters
                      ? resetFilters
                      : () => handleQueryChange('')
                  }
                  className="mt-5 min-h-11 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
                >
                  {hiddenByFilters
                    ? 'Clear filters'
                    : 'Clear search'}
                </button>
              </Motion.div>
            )}

            {/* Animated results */}

            <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
  <AnimatePresence initial={false} mode="popLayout">
    {pagination.items.map(result => (
      <Motion.article
        key={result.company.company_number}
        layout="position"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.2,
          layout: {
            duration: 0.25,
          },
        }}
        className="min-w-0"
      >
        <CompanyCard
          result={result}
          query={query}
          onViewDetails={setSelectedCompany}
        />
      </Motion.article>
    ))}
  </AnimatePresence>
</div>

            <Pagination
  pagination={pagination}
  onChange={handlePageChange}
/>
          </section>
        </div>
      </main>
      <Footer />
      {selectedCompany && (
  <Suspense
    fallback={
      <div
        role="status"
        className="fixed bottom-4 right-4 z-40 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-card"
      >
        Opening company details...
      </div>
    }
  >
    <CompanyDrawer
      key={selectedCompany.company_number}
      company={selectedCompany}
      onClose={() => setSelectedCompany(null)}
    />
  </Suspense>
)}
    </div>
  )
}