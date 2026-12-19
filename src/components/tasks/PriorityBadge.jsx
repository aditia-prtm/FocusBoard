import { PRIORITY } from '../../utils/constants.js'

const PRIORITY_STYLES = {
  [PRIORITY.LOW]: {
    label: 'Rendah',
    className: 'bg-[#241468] text-indigo-200 border border-indigo-400/20',
  },
  [PRIORITY.MEDIUM]: {
    label: 'Sedang',
    className: 'bg-amber-400/15 text-amber-200 border border-amber-300/30',
  },
  [PRIORITY.HIGH]: {
    label: 'Tinggi',
    className: 'bg-red-500/20 text-red-200 border border-red-400/30',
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
