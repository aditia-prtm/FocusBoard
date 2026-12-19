import { AlertCircle, Calendar } from 'lucide-react'
import { STATUS } from '../../utils/constants.js'
import { formatDue, isDueToday, isOverdue } from '../../utils/dates.js'

export default function DueBadge({ task }) {
  if (!task?.due_date) return null

  const overdue = isOverdue(task)
  const dueToday = isDueToday(task.due_date) && task.status !== STATUS.DONE
  const formatted = formatDue(task.due_date)

  if (overdue) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 border border-red-400/30 px-2 py-0.5 text-xs font-medium text-red-200">
        <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Terlambat · {formatted}</span>
      </span>
    )
  }

  if (dueToday) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 border border-amber-300/30 px-2 py-0.5 text-xs font-medium text-amber-200">
        <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Hari ini</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#241468] border border-indigo-400/20 px-2 py-0.5 text-xs font-medium text-indigo-200">
      <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{formatted}</span>
    </span>
  )
}
