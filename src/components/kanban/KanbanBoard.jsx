import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { STATUS } from '../../utils/constants.js'
import { calcPosition } from '../../utils/position.js'
import KanbanColumn from './KanbanColumn.jsx'
import TaskCard from './TaskCard.jsx'

const COLUMNS = [
  { status: STATUS.TODO, title: 'To Do' },
  { status: STATUS.DOING, title: 'Doing' },
  { status: STATUS.DONE, title: 'Done' },
]

export default function KanbanBoard({ tasks, onMoveTask, onTaskClick }) {
  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 120, tolerance: 8 },
    })
  )

  function handleDragStart(event) {
    const task = event.active.data.current?.task
    if (task) {
      setActiveTask(task)
    }
  }

  function handleDragEnd(event) {
    const { active, over } = event
    setActiveTask(null)

    if (!over || active.id === over.id) return

    const draggedTask = tasks.find((t) => t.id === active.id)
    if (!draggedTask) return

    const overData = over.data.current
    const targetStatus =
      overData?.type === 'column'
        ? overData.status
        : overData?.type === 'task'
          ? overData.task.status
          : null

    if (!targetStatus) return

    const targetList = tasks
      .filter((t) => t.status === targetStatus && t.id !== draggedTask.id)
      .sort((a, b) => a.position - b.position)

    let targetIndex = targetList.length

    if (overData?.type === 'task') {
      const overIndexInTarget = targetList.findIndex((t) => t.id === over.id)
      if (overIndexInTarget !== -1) {
        if (draggedTask.status === targetStatus) {
          const originalList = tasks
            .filter((t) => t.status === targetStatus)
            .sort((a, b) => a.position - b.position)
          const activeOrigIdx = originalList.findIndex(
            (t) => t.id === draggedTask.id
          )
          const overOrigIdx = originalList.findIndex((t) => t.id === over.id)

          targetIndex =
            activeOrigIdx < overOrigIdx
              ? overIndexInTarget + 1
              : overIndexInTarget
        } else {
          targetIndex = overIndexInTarget
        }
      }
    }

    const prevTask = targetList[targetIndex - 1]
    const nextTask = targetList[targetIndex]
    const newPosition = calcPosition(prevTask?.position, nextTask?.position)

    onMoveTask({
      id: draggedTask.id,
      status: targetStatus,
      position: newPosition,
    })
  }

  function handleDragCancel() {
    setActiveTask(null)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {COLUMNS.map((col) => {
          const columnTasks = tasks
            .filter((t) => t.status === col.status)
            .sort((a, b) => a.position - b.position)

          return (
            <KanbanColumn
              key={col.status}
              status={col.status}
              title={col.title}
              tasks={columnTasks}
              onTaskClick={onTaskClick}
            />
          )
        })}
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  )
}
