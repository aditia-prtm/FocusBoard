import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { CheckSquare } from 'lucide-react'
import { STATUS } from '../../utils/constants.js'
import DueBadge from '../tasks/DueBadge.jsx'
import PriorityBadge from '../tasks/PriorityBadge.jsx'

export default function TaskCard({ task, onClick, isOverlay = false }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: { type: 'task', task },
    disabled: isOverlay,
  })

  const style = isOverlay
    ? undefined
    : {
        transform: CSS.Transform.toString(transform),
        transition,
      }

  const isDone = task.status === STATUS.DONE
  const subtasks = task.subtasks || []
  const totalSubtasks = subtasks.length
  const doneSubtasks = subtasks.filter((s) => s.is_done).length

  return (
    <div
      ref={isOverlay ? undefined : setNodeRef}
      style={style}
      {...(isOverlay ? {} : attributes)}
      {...(isOverlay ? {} : listeners)}
      onClick={() => {
        if (!isOverlay && onClick) onClick(task)
      }}
      role="button"
      tabIndex={isOverlay ? -1 : 0}
      onKeyDown={(e) => {
        if (!isOverlay && onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick(task)
        }
      }}
      className={`rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-sm select-none touch-manipulation transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        isOverlay
          ? 'shadow-lg rotate-2 cursor-grabbing border-indigo-400 dark:border-indigo-500'
          : 'cursor-grab hover:border-indigo-300 dark:hover:border-indigo-700'
      } ${isDragging ? 'opacity-40' : ''}`}
    >
      <p
        className={`text-sm font-medium line-clamp-2 ${
          isDone
            ? 'line-through text-slate-500 dark:text-slate-400'
            : 'text-slate-900 dark:text-slate-100'
        }`}
      >
        {task.title}
      </p>

      {task.description && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
          {task.description}
        </p>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <PriorityBadge priority={task.priority} />
        <DueBadge task={task} />

        {totalSubtasks > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <CheckSquare className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>
              {doneSubtasks}/{totalSubtasks}
            </span>
          </span>
        )}
      </div>
    </div>
  )
}
