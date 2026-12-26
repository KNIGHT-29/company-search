import { motion as Motion } from 'motion/react'
import {
  ArrowUpRight,
  Lightbulb,
} from 'lucide-react'

export default function SearchSuggestions({
  suggestions,
  onSelect,
}) {
  if (suggestions.length === 0) {
    return null
  }

  const hasCINSuggestions = suggestions.some(
    suggestion => suggestion.type === 'cin'
  )

  return (
    <Motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto mt-6 max-w-md text-left"
    >
      <div className="mb-3 flex items-center gap-2">
        <Lightbulb
          size={17}
          className="text-brand-600"
          aria-hidden="true"
        />

        <h4 className="text-sm font-semibold text-slate-800">
          Did you mean?
        </h4>
      </div>

      <div className="space-y-2">
        {suggestions.map(suggestion => (
          <Motion.button
            key={suggestion.query}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(suggestion.query)}
            className="group flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-left transition-colors hover:bg-brand-100"
          >
            <div className="min-w-0 flex-1">
              <p
                className={`text-sm font-medium text-brand-800 ${
                  suggestion.type === 'cin'
                    ? 'break-all font-mono'
                    : 'break-words'
                }`}
              >
                {suggestion.label}
              </p>

              {suggestion.source === 'former' && (
                <p className="mt-1 text-xs text-brand-700">
                  Former company name
                </p>
              )}
            </div>

            <ArrowUpRight
              size={17}
              className="shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Motion.button>
        ))}
      </div>

      {hasCINSuggestions && (
        <p className="mt-3 text-xs leading-relaxed text-amber-800">
          These are similar identifiers, not verified matches.
          Check the CIN carefully before using a record.
        </p>
      )}
    </Motion.div>
  )
}