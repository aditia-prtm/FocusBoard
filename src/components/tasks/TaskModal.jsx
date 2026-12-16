import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { PRIORITY } from '../../utils/constants.js'
import Button from '../ui/Button.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'
import Input from '../ui/Input.jsx'
import Modal from '../ui/Modal.jsx'
import FocusButton from '../focus/FocusButton.jsx'
import SubtaskList from './SubtaskList.jsx'

function TaskForm({ task, onClose, onSave, onRequestDelete, saving }) {
  const [title, setTitle] = useState(task.title || '')
  const [description, setDescription] = useState(task.description || '')
  const [priority, setPriority] = useState(task.priority || PRIORITY.MEDIUM)
  const [dueDate, setDueDate] = useState(task.due_date || '')
  const [titleError, setTitleError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()

    if (!trimmed) {
      setTitleError('Judul tugas wajib diisi.')
      return
    }
    if (trimmed.length > 200) {
      setTitleError('Judul tugas maksimal 200 karakter.')
      return
    }

    setTitleError('')
    await onSave({
      id: task.id,
      title: trimmed,
      description,
      priority,
      due_date: dueDate || null,
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3 py-2.5">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Timer Fokus
        </span>
        <FocusButton task={task} />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Judul Tugas"
          placeholder="Apa yang perlu dikerjakan?"
          maxLength={200}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={titleError}
          autoFocus
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="task-priority"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Prioritas
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <option value={PRIORITY.LOW}>Rendah</option>
              <option value={PRIORITY.MEDIUM}>Sedang</option>
              <option value={PRIORITY.HIGH}>Tinggi</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-due-date"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Deadline (opsional)
            </label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Deskripsi (opsional)
          </label>
          <textarea
            id="task-description"
            rows={3}
            placeholder="Tambahkan detail atau catatan tugas..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onRequestDelete}
            disabled={saving}
            className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Hapus
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onClose}
              disabled={saving}
            >
              Batal
            </Button>
            <Button type="submit" size="sm" loading={saving}>
              Simpan
            </Button>
          </div>
        </div>
      </form>

      <SubtaskList taskId={task.id} />
    </div>
  )
}

export default function TaskModal({
  task,
  isOpen,
  onClose,
  onSave,
  onDelete,
  saving = false,
  deleting = false,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false)

  async function handleConfirmDelete() {
    if (!task) return
    await onDelete(task.id)
    setConfirmOpen(false)
    onClose()
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Detail Tugas"
        maxWidth="max-w-lg"
      >
        {isOpen && task && (
          <TaskForm
            key={task.id}
            task={task}
            onClose={onClose}
            onSave={onSave}
            onRequestDelete={() => setConfirmOpen(true)}
            saving={saving}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Tugas"
        description={`Yakin ingin menghapus tugas "${task?.title}"?`}
        confirmLabel="Hapus Tugas"
        loading={deleting}
      />
    </>
  )
}
