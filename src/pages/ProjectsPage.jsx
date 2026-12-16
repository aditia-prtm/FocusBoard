import { useState } from 'react'
import { FolderKanban, Plus } from 'lucide-react'
import {
  useCreateProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
} from '../hooks/useProjects.js'
import Button from '../components/ui/Button.jsx'
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'
import ProjectFormModal from '../components/projects/ProjectFormModal.jsx'

export default function ProjectsPage() {
  const [showArchived, setShowArchived] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [deletingProject, setDeletingProject] = useState(null)

  const {
    data: projects = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProjects(showArchived)

  const createMutation = useCreateProject()
  const updateMutation = useUpdateProject()
  const deleteMutation = useDeleteProject()

  function openCreateModal() {
    setEditingProject(null)
    setFormOpen(true)
  }

  function openEditModal(project) {
    setEditingProject(project)
    setFormOpen(true)
  }

  async function handleFormSubmit(values) {
    if (editingProject) {
      await updateMutation.mutateAsync({ id: editingProject.id, ...values })
    } else {
      await createMutation.mutateAsync(values)
    }
    setFormOpen(false)
    setEditingProject(null)
  }

  function handleToggleArchive(project) {
    updateMutation.mutate({
      id: project.id,
      is_archived: !project.is_archived,
    })
  }

  async function handleConfirmDelete() {
    if (!deletingProject) return
    await deleteMutation.mutateAsync(deletingProject.id)
    setDeletingProject(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Proyek</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Kelola proyek aktif dan arsip tugasmu.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showArchived}
              onChange={(e) => setShowArchived(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>Tampilkan arsip</span>
          </label>

          <Button variant="primary" size="sm" onClick={openCreateModal}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Proyek Baru
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-36 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 animate-pulse space-y-3"
            >
              <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/60" />
              <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800/60" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-6 text-center space-y-3">
          <p className="text-sm text-red-700 dark:text-red-300">
            Gagal memuat proyek: {error?.message || 'Terjadi kesalahan.'}
          </p>
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Coba lagi
          </Button>
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="Belum ada proyek"
          description={
            showArchived
              ? 'Belum ada proyek aktif maupun yang diarsipkan.'
              : 'Buat proyek pertamamu untuk mulai menyusun tugas di papan Kanban.'
          }
          actionLabel="Proyek Baru"
          onAction={openCreateModal}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={openEditModal}
              onToggleArchive={handleToggleArchive}
              onDelete={setDeletingProject}
              isUpdating={updateMutation.isPending}
            />
          ))}
        </div>
      )}

      <ProjectFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false)
          setEditingProject(null)
        }}
        onSubmit={handleFormSubmit}
        project={editingProject}
        loading={createMutation.isPending || updateMutation.isPending}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleConfirmDelete}
        title="Hapus Proyek"
        description={`Yakin ingin menghapus "${deletingProject?.name}"? Menghapus proyek ini juga menghapus semua tugasnya.`}
        confirmLabel="Hapus Proyek"
        loading={deleteMutation.isPending}
      />
    </div>
  )
}
