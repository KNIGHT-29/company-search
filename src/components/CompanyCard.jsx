import {
  ArrowRight,
  CalendarDays,
  History,
  IndianRupee,
  MapPin,
  Search,
  TriangleAlert,
} from 'lucide-react'

import StatusBadge from './StatusBadge.jsx'
import CopyButton from './CopyButton.jsx'

import {
  formatCapital,
  formatExactCapital,
  formatDate,
} from '../lib/format.js'

import {
  getCoreName,
  normalizeCIN,
} from '../lib/normalize.js'

import { getHighlightParts } from '../lib/highlight.js'

function Highlight({ value, terms }) {
  const parts = getHighlightParts(value, terms)

  return (
    <>
      {parts.map((part, index) =>
        part.highlighted ? (
          <mark
            key={index}
            className="rounded-sm bg-brand-100 text-brand-900"
          >
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        )
      )}
    </>
  )
}

function DetailItem({ icon: Icon, label, value, title }) {
  return (
    <div className="min-w-0">
      <div className="mb-1.5 flex items-center gap-1.5">
        <Icon
          size={13}
          strokeWidth={1.8}
          className="shrink-0 text-slate-500"
          aria-hidden="true"
        />

        <span className="text-xs text-slate-500">
          {label}
        </span>
      </div>

      <p
        title={title}
        className="break-words text-sm font-semibold text-slate-800"
      >
        {value}
      </p>
    </div>
  )
}

export default function CompanyCard({
  result,
  query,
  onViewDetails,
}) {
  const { company, matchType, matchReason } = result

  const isFuzzy = matchType.endsWith('-fuzzy')
  const isCINMatch = matchType.startsWith('cin-')
  const isOldNameMatch = matchType.startsWith('old-name-')

  const nameTerms = getCoreName(query)
    .split(' ')
    .filter(term => term.length >= 2)

  const currentTerms =
    !isFuzzy && !isCINMatch && !isOldNameMatch
      ? nameTerms
      : []

  const oldTerms =
    !isFuzzy && isOldNameMatch
      ? nameTerms
      : []

  const cinTerms =
    isCINMatch && !isFuzzy
      ? [normalizeCIN(query)]
      : []

  return (
    <div className="group flex h-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all duration-300 hover:border-brand-200 hover:shadow-card">

      {/* Company identity */}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 flex-1 basis-48 break-words text-base font-semibold leading-snug tracking-tight text-slate-900">
          <Highlight
            value={company.name}
            terms={currentTerms}
          />
        </h3>

        <StatusBadge status={company.status} />
      </div>

      {/* Company number */}

      <div className="mt-2 flex min-w-0 items-center justify-between gap-2">
        <p className="min-w-0 break-all font-mono text-xs leading-relaxed text-slate-600 sm:text-sm">
          <Highlight
            value={company.company_number}
            terms={cinTerms}
          />
        </p>

        <CopyButton value={company.company_number} />
      </div>

      {/* Company information */}

      <div className="company-card-details mt-3 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-slate-100 pt-4">
        <DetailItem
          icon={MapPin}
          label="Registered state"
          value={company.state}
        />

        <DetailItem
          icon={CalendarDays}
          label="Incorporated"
          value={formatDate(company.incorporated)}
        />

        <DetailItem
          icon={IndianRupee}
          label="Paid-up capital"
          value={formatCapital(company.paid_up_capital_inr)}
          title={formatExactCapital(company.paid_up_capital_inr)}
        />
      </div>

      {/* Former company name */}

      {company.old_name && (
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <History
              size={14}
              className="shrink-0 text-slate-500"
              aria-hidden="true"
            />

            <span className="text-xs font-medium text-slate-500">
              Former name
            </span>
          </div>

          <p className="mt-1.5 break-words text-sm leading-relaxed text-slate-700">
            <Highlight
              value={company.old_name}
              terms={oldTerms}
            />
          </p>
        </div>
      )}

      {/* Match explanation and detail action */}

      {(matchReason || onViewDetails) && (
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            {matchReason && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium ${
                  isFuzzy
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-brand-50 text-brand-700'
                }`}
              >
                {isFuzzy ? (
                  <TriangleAlert size={12} aria-hidden="true" />
                ) : (
                  <Search size={12} aria-hidden="true" />
                )}

                {matchReason}
              </span>
            )}

            {onViewDetails && (
              <button
                type="button"
                onClick={() => onViewDetails(company)}
                className="ml-auto inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-900"
              >
                View details

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {matchType === 'cin-fuzzy' && (
            <p className="mt-2 text-xs leading-relaxed text-amber-800">
              Similar identifier. Verify the CIN before relying
              on this result.
            </p>
          )}
        </div>
      )}
    </div>
  )
}