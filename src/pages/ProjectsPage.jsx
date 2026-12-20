import { useState } from 'react'
import { motion } from 'framer-motion'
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Proyek</h1>
          <p className="text-sm text-[#c9c2f5] mt-1">
            Kelola proyek aktif dan arsip tugasmu.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-indigo-100 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showArchived}
              onChange={(e) => setShowArchived(e.target.checked)}
              className="h-4 w-4 rounded border-indigo-400/40 bg-[#14093d] text-[#f5c542] focus:ring-amber-300"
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
              className="h-36 rounded-3xl border border-[#2f2380] bg-[#1a1150] p-5 animate-pulse space-y-3"
            >
              <div className="h-4 w-1/2 rounded bg-[#2a1f8f]" />
              <div className="h-3 w-full rounded bg-[#2a1f8f]" />
              <div className="h-3 w-2/3 rounded bg-[#2a1f8f]" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/50 p-6 text-center space-y-3">
          <p className="text-sm text-red-200">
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
    </motion.div>
  )
}
