import { PRIORITY } from '../../utils/constants.js'

const PRIORITY_STYLES = {
  [PRIORITY.LOW]: {
    label: 'Rendah',
    className:
      'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  },
  [PRIORITY.MEDIUM]: {
    label: 'Sedang',
    className:
      'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  },
  [PRIORITY.HIGH]: {
    label: 'Tinggi',
    className: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
  },
}

export default function PriorityBadge({ priority = PRIORITY.MEDIUM }) {
  const info = PRIORITY_STYLES[priority] || PRIORITY_STYLES[PRIORITY.MEDIUM]

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${info.className}`}
    >
      {info.label}
    </span>
  )
}
