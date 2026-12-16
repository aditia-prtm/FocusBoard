import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { STATUS } from '../../utils/constants.js'
import TaskCard from './TaskCard.jsx'

export default function KanbanColumn({ status, title, tasks, onTaskClick }) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: { type: 'column', status },
  })

  const isDoneColumn = status === STATUS.DONE

  return (
    <section
      aria-label={`Kolom ${title}`}
      className={`flex-1 min-w-72 flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 p-3 transition-colors ${
        isDoneColumn ? 'opacity-85' : ''
      } ${isOver ? 'ring-2 ring-indigo-500/60 bg-indigo-50/40 dark:bg-indigo-950/20' : ''}`}
    >
      <header className="flex items-center justify-between gap-2 px-1 pb-3">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {title}
        </h2>
        <span className="rounded-full bg-slate-200 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
          {tasks.length}
        </span>
      </header>

      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={setNodeRef}
          className="flex-1 min-h-36 space-y-2.5"
        >
          {tasks.length === 0 ? (
            <div className="h-28 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs text-slate-400 dark:text-slate-500">
              Tarik tugas ke sini
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard key={task.id} task={task} onClick={onTaskClick} />
            ))
          )}
        </div>
      </SortableContext>
    </section>
  )
}
