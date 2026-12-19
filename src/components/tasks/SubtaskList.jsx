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
    <div className="space-y-3 pt-4 border-t border-indigo-400/20">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-indigo-100">Subtugas</h3>
        {subtasks.length > 0 && (
          <span className="text-xs text-indigo-200/80">
            {doneCount}/{subtasks.length} selesai
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="py-2 flex items-center gap-2 text-xs text-indigo-200/80">
          <Spinner size="sm" />
          <span>Memuat subtugas...</span>
        </div>
      ) : isError ? (
        <p className="text-xs text-red-300">Gagal memuat subtugas.</p>
      ) : (
        <>
          {subtasks.length > 0 && (
            <ul className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {subtasks.map((sub) => (
                <li
                  key={sub.id}
                  className="flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 hover:bg-white/5 group"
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
                      className="h-4 w-4 rounded border-indigo-400/40 bg-[#14093d] text-[#f5c542] focus:ring-amber-300 shrink-0"
                    />
                    <span
                      className={`text-sm truncate ${
                        sub.is_done
                          ? 'line-through text-indigo-200/50'
                          : 'text-indigo-50'
                      }`}
                    >
                      {sub.title}
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(sub.id)}
                    aria-label={`Hapus subtugas ${sub.title}`}
                    className="rounded p-1 text-indigo-200/70 hover:text-red-300 hover:bg-red-500/20 opacity-70 group-hover:opacity-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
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
              className="flex-1 rounded-xl border border-indigo-400/25 px-3 py-1.5 text-sm bg-[#14093d] text-white placeholder:text-indigo-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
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
