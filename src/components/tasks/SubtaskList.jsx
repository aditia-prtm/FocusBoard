import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import {
  useCreateSubtask,
  useDeleteSubtask,
  useSubtasks,
  useUpdateSubtask,
} from '../../hooks/useSubtasks.js'
import { calcPosition } from '../../utils/position.js'
import Button from '../ui/Button.jsx'
import Spinner from '../ui/Spinner.jsx'

export default function SubtaskList({ taskId }) {
  const [newTitle, setNewTitle] = useState('')
  const { data: subtasks = [], isLoading, isError } = useSubtasks(taskId)
  const createMutation = useCreateSubtask(taskId)
  const updateMutation = useUpdateSubtask(taskId)
  const deleteMutation = useDeleteSubtask(taskId)

  const doneCount = subtasks.filter((s) => s.is_done).length

  async function handleAdd() {
    const trimmed = newTitle.trim()
    if (!trimmed) return

    const last = subtasks[subtasks.length - 1]
    const position = calcPosition(last?.position, null)

    await createMutation.mutateAsync({
      task_id: taskId,
      title: trimmed,
      position,
    })
    setNewTitle('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  return (
    <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Subtugas
        </h3>
        {subtasks.length > 0 && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {doneCount}/{subtasks.length} selesai
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="py-2 flex items-center gap-2 text-xs text-slate-500">
          <Spinner size="sm" />
          <span>Memuat subtugas...</span>
        </div>
      ) : isError ? (
        <p className="text-xs text-red-600 dark:text-red-400">
          Gagal memuat subtugas.
        </p>
      ) : (
        <>
          {subtasks.length > 0 && (
            <ul className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {subtasks.map((sub) => (
                <li
                  key={sub.id}
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 group"
                >
                  <label className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sub.is_done}
                      onChange={(e) =>
                        updateMutation.mutate({
                          id: sub.id,
                          is_done: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0"
                    />
                    <span
                      className={`text-sm truncate ${
                        sub.is_done
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {sub.title}
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(sub.id)}
                    aria-label={`Hapus subtugas ${sub.title}`}
                    className="rounded p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 dark:hover:text-red-400 opacity-70 group-hover:opacity-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              maxLength={200}
              placeholder="Tambah subtugas..."
              aria-label="Judul subtugas baru"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              loading={createMutation.isPending}
              disabled={!newTitle.trim()}
              onClick={handleAdd}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
