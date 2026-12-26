import { useEffect, useId, useRef } from 'react'

import {
  Building2,
  CalendarDays,
  Database,
  History,
  IndianRupee,
  MapPin,
  X,
} from 'lucide-react'

import StatusBadge from './StatusBadge.jsx'
import CopyButton from './CopyButton.jsx'

import {
  formatCapital,
  formatExactCapital,
  formatDate,
} from '../lib/format.js'

function getCompanyType(cin) {
  const type = cin.slice(12, 15)

  if (type === 'PTC') {
    return 'Private Limited Company'
  }

  if (type === 'PLC') {
    return 'Public Limited Company'
  }

  return 'Not specified'
}

function InformationItem({ icon: Icon, label, value }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex items-center gap-2">
        <Icon
          size={15}
          className="shrink-0 text-brand-600"
          aria-hidden="true"
        />

        <span className="text-xs font-medium text-slate-500">
          {label}
        </span>
      </div>

      <p className="mt-2 break-words text-sm font-semibold leading-relaxed text-slate-900">
        {value}
      </p>
    </div>
  )
}

export default function CompanyDrawer({
  company,
  onClose,
}) {
  const dialogRef = useRef(null)
  const headingId = useId()

  useEffect(() => {
    const dialog = dialogRef.current

    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  function closeDrawer() {
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) {
          closeDrawer()
        }
      }}
      className="company-drawer fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden border-0 bg-white p-0 shadow-elevated backdrop:bg-slate-900/45 sm:max-w-[520px]"
    >
      <div className="flex h-full min-h-0 flex-col">

        {/* Drawer header */}

        <header className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2
            id={headingId}
            className="text-base font-semibold text-slate-900"
          >
            Company details
          </h2>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close company details"
            className="flex size-11 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={21} aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable content */}

        <div className="min-h-0 flex-1 overflow-y-auto">

          {/* Company identity */}

          <section className="search-surface border-b border-slate-200 px-5 py-6 sm:px-6">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <Building2
                  size={25}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="break-words text-xl font-bold leading-snug tracking-tight text-slate-900">
                  {company.name}
                </h3>

                <div className="mt-3">
                  <StatusBadge status={company.status} />
                </div>
              </div>
            </div>

            {/* CIN */}

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-xs font-medium text-slate-500">
                Corporate Identification Number
              </p>

              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="min-w-0 break-all font-mono text-sm font-medium text-slate-800">
                  {company.company_number}
                </p>

                <CopyButton value={company.company_number} />
              </div>
            </div>
          </section>

          <div className="space-y-7 px-5 py-6 sm:px-6">

            {/* Company information */}

            <section>
              <h3 className="mb-4 text-base font-semibold text-slate-900">
                Company information
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <InformationItem
                  icon={MapPin}
                  label="Registered state"
                  value={company.state}
                />

                <InformationItem
                  icon={CalendarDays}
                  label="Incorporation date"
                  value={formatDate(company.incorporated)}
                />

                <InformationItem
                  icon={Building2}
                  label="Company type"
                  value={getCompanyType(company.company_number)}
                />

                <InformationItem
                  icon={Database}
                  label="Company status"
                  value={company.status}
                />
              </div>
            </section>

            {/* Financial information */}

            <section>
              <h3 className="mb-4 text-base font-semibold text-slate-900">
                Financial information
              </h3>

              <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
                <div className="flex items-center gap-2 text-brand-700">
                  <IndianRupee
                    size={16}
                    aria-hidden="true"
                  />

                  <p className="text-sm font-medium">
                    Paid-up capital
                  </p>
                </div>

                <p className="mt-3 text-3xl font-bold tracking-tight text-brand-900">
                  {formatCapital(company.paid_up_capital_inr)}
                </p>

                <p className="mt-1 text-sm font-medium text-brand-700">
                  {formatExactCapital(company.paid_up_capital_inr)}
                </p>
              </div>
            </section>

            {/* Previous name */}

            <section>
              <h3 className="mb-4 text-base font-semibold text-slate-900">
                Name history
              </h3>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2">
                  <History
                    size={17}
                    className="text-slate-500"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-medium text-slate-600">
                    Former company name
                  </span>
                </div>

                <p className="mt-3 break-words text-sm leading-relaxed text-slate-800">
                  {company.old_name ||
                    'No former name provided in the dataset.'}
                </p>
              </div>
            </section>

            {/* Dataset disclosure */}

            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Database
                size={17}
                className="mt-0.5 shrink-0 text-slate-500"
                aria-hidden="true"
              />

              <div>
                <p className="text-xs font-semibold text-slate-700">
                  Sample company record
                </p>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  This information comes from the supplied
                  fictional company dataset and is not a
                  verified MCA registry record.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}

        <footer className="shrink-0 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={closeDrawer}
            className="min-h-11 w-full rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 active:bg-brand-800"
          >
            Back to results
          </button>
        </footer>
      </div>
    </dialog>
  )
}