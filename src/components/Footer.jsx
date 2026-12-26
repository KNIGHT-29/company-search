import { Database } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-slate-700">
          Company Search
        </p>

        <div className="flex items-start gap-2">
          <Database
            size={14}
            className="mt-0.5 shrink-0 text-slate-500"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-slate-500">
            Fictional company dataset · Not an official MCA registry
          </p>
        </div>
      </div>
    </footer>
  )
}