const statusStyles = {
  Active: {
    badge: 'bg-emerald-50 text-emerald-800 ring-emerald-100',
    dot: 'bg-emerald-600',
  },

  Amalgamated: {
    badge: 'bg-blue-50 text-blue-800 ring-blue-100',
    dot: 'bg-blue-600',
  },

  'Strike Off': {
    badge: 'bg-red-50 text-red-800 ring-red-100',
    dot: 'bg-red-600',
  },

  'Under Liquidation': {
    badge: 'bg-amber-50 text-amber-900 ring-amber-100',
    dot: 'bg-amber-600',
  },
}

export default function StatusBadge({ status }) {
  const style = statusStyles[status] ?? {
    badge: 'bg-slate-100 text-slate-700 ring-slate-200',
    dot: 'bg-slate-500',
  }

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium ring-1 ring-inset ${style.badge}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${style.dot}`}
      />

      {status}
    </span>
  )
}