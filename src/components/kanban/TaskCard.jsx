import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { CheckSquare, GripVertical } from 'lucide-react'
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
      className={`rounded-2xl border border-[#2f2380] bg-[#1a1150] p-3.5 shadow-sm select-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] flex items-start gap-2.5 ${
        isOverlay
          ? 'shadow-xl rotate-2 cursor-grabbing border-[#f5c542]'
          : 'cursor-pointer hover:border-[#4a3bd0] hover:bg-[#221783]/70'
      } ${isDragging ? 'opacity-40' : ''}`}
    >
      <button
        type="button"
        aria-label={`Seret tugas ${task.title}`}
        onClick={(e) => e.stopPropagation()}
        {...(isOverlay ? {} : attributes)}
        {...(isOverlay ? {} : listeners)}
        className="mt-0.5 -ml-1 p-1.5 rounded-lg text-indigo-300/60 hover:text-white hover:bg-white/10 touch-none cursor-grab active:cursor-grabbing shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
      >
        <GripVertical className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium line-clamp-2 ${
            isDone ? 'line-through text-indigo-200/60' : 'text-white'
          }`}
        >
          {task.title}
        </p>

        {task.description && (
          <p className="mt-1 text-xs text-indigo-200/75 line-clamp-1">
            {task.description}
          </p>
        )}

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <PriorityBadge priority={task.priority} />
          <DueBadge task={task} />

          {totalSubtasks > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#241468] border border-indigo-400/20 px-2 py-0.5 text-xs font-medium text-indigo-200">
              <CheckSquare className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>
                {doneSubtasks}/{totalSubtasks}
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
