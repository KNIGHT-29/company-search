import { useMemo, useState } from 'react'
import companies from './data/companies.json'
import { createCompanySearch } from './lib/search.js'

const searchCompanies = createCompanySearch(companies)

export default function App() {
  const [query, setQuery] = useState('')

  const results = useMemo(
    () => searchCompanies(query),
    [query]
  )

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Company Search
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Search by company name, former name or CIN.
        </p>

        <input
          type="search"
          aria-label="Search companies"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search companies..."
          className="mt-6 w-full rounded-lg border border-slate-300 bg-white p-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <p className="my-4 text-sm text-slate-600">
          {results.length} companies found
        </p>

        {results.length === 0 && (
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-center">
            No matching companies found.
          </div>
        )}

        <div className="space-y-3">
          {results.slice(0, 20).map(result => {
            const company = result.company

            return (
              <article
                key={company.company_number}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="font-semibold text-slate-900">
                    {company.name}
                  </h2>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
                    {company.status}
                  </span>
                </div>

                <p className="mt-2 break-all font-mono text-sm text-slate-500">
                  {company.company_number}
                </p>

                <p className="mt-2 text-sm text-slate-600">
                  {company.state} · {company.incorporated}
                </p>

                {company.old_name && (
                  <p className="mt-2 text-sm text-slate-500">
                    Formerly: {company.old_name}
                  </p>
                )}

                {result.matchReason && (
                  <span className="mt-3 inline-block rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                    {result.matchReason}
                  </span>
                )}
              </article>
            )
          })}
        </div>

        {results.length > 20 && (
          <p className="my-6 text-center text-sm text-slate-500">
            Showing first 20 of {results.length} results
          </p>
        )}
      </div>
    </main>
  )
}