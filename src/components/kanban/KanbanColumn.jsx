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
      className={`min-w-0 flex flex-col rounded-3xl border border-[#2f2380] bg-[#120a35] p-3.5 transition-colors ${
        isDoneColumn ? 'opacity-85' : ''
      } ${isOver ? 'ring-2 ring-[#f5c542]/70 bg-[#1a1150]' : ''}`}
    >
      <header className="flex items-center justify-between gap-2 px-1 pb-3">
        <h2 className="text-sm font-bold text-white">{title}</h2>
        <span className="rounded-full bg-[#1a1150] border border-[#3b2cb0] px-2.5 py-0.5 text-xs font-semibold text-[#c9c2f5]">
          {tasks.length}
        </span>
      </header>

      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} className="flex-1 min-h-24 md:min-h-36 space-y-2.5">
          {tasks.length === 0 ? (
            <div className="h-24 md:h-28 rounded-xl border-2 border-dashed border-indigo-400/25 flex items-center justify-center text-xs text-indigo-300/60">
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
