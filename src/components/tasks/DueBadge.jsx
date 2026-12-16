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
      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 dark:bg-red-950/60 px-2 py-0.5 text-xs font-medium text-red-700 dark:text-red-300">
        <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Terlambat · {formatted}</span>
      </span>
    )
  }

  if (dueToday) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
        <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Hari ini</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
      <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{formatted}</span>
    </span>
  )
}
