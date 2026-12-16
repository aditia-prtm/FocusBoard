const ACCENT_CLASSES = {
  default: 'text-slate-900 dark:text-slate-100',
  indigo: 'text-indigo-600 dark:text-indigo-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  amber: 'text-amber-500 dark:text-amber-400',
  red: 'text-red-600 dark:text-red-400',
}

export default function StatCard({
  value,
  label,
  icon: Icon,
  accent = 'default',
}) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex items-start justify-between gap-3">
      <div className="space-y-1">
        <p
          className={`text-3xl font-semibold tabular-nums ${
            ACCENT_CLASSES[accent] || ACCENT_CLASSES.default
          }`}
        >
          {value}
        </p>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </p>
      </div>
      {Icon && (
        <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      )}
    </div>
  )
}
