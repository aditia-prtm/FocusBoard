import { useState } from 'react'
import { Check } from 'lucide-react'
import { PROJECT_COLORS } from '../../utils/constants.js'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'
import Modal from '../ui/Modal.jsx'

function ProjectForm({ project, onClose, onSubmit, loading }) {
  const isEditing = Boolean(project)
  const [name, setName] = useState(project?.name || '')
  const [description, setDescription] = useState(project?.description || '')
  const [color, setColor] = useState(project?.color || PROJECT_COLORS[0])
  const [nameError, setNameError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()

    if (!trimmed) {
      setNameError('Nama proyek wajib diisi.')
      return
    }
    if (trimmed.length > 100) {
      setNameError('Nama proyek maksimal 100 karakter.')
      return
    }

    setNameError('')
    await onSubmit({
      name: trimmed,
      description,
      color,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Nama Proyek"
        placeholder="Misal: Skripsi, Belajar React, Freelance"
        maxLength={100}
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={nameError}
        autoFocus
      />

      <div className="space-y-1.5">
        <label
          htmlFor="project-description"
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Deskripsi (opsional)
        </label>
        <textarea
          id="project-description"
          rows={3}
          placeholder="Catatan singkat tentang proyek ini..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
      </div>

      <div className="space-y-2">
        <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Warna Proyek
        </span>
        <div className="flex flex-wrap gap-2">
          {PROJECT_COLORS.map((preset) => {
            const selected = color === preset
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setColor(preset)}
                aria-label={`Pilih warna ${preset}`}
                aria-pressed={selected}
                style={{ backgroundColor: preset }}
                className={`h-8 w-8 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-offset-slate-900 ${
                  selected
                    ? 'scale-110 ring-2 ring-slate-900 dark:ring-white ring-offset-2 dark:ring-offset-slate-900'
                    : 'hover:scale-105'
                }`}
              >
                {selected && <Check className="h-4 w-4" aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onClose}
          disabled={loading}
        >
          Batal
        </Button>
        <Button type="submit" size="sm" loading={loading}>
          {isEditing ? 'Simpan Perubahan' : 'Buat Proyek'}
        </Button>
      </div>
    </form>
  )
}

export default function ProjectFormModal({
  isOpen,
  onClose,
  onSubmit,
  project = null,
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project ? 'Edit Proyek' : 'Proyek Baru'}
    >
      {isOpen && (
        <ProjectForm
          key={project?.id || 'new'}
          project={project}
          onClose={onClose}
          onSubmit={onSubmit}
          loading={loading}
        />
      )}
    </Modal>
  )
}
