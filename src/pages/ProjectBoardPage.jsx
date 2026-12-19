import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Plus, Search, X } from 'lucide-react'
import { useProject } from '../hooks/useProjects.js'
import {
  useCreateTask,
  useDeleteTask,
  useMoveTask,
  useTasks,
  useUpdateTask,
} from '../hooks/useTasks.js'
import { PRIORITY, STATUS } from '../utils/constants.js'
import { calcPosition } from '../utils/position.js'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import KanbanBoard from '../components/kanban/KanbanBoard.jsx'
import TaskModal from '../components/tasks/TaskModal.jsx'

export default function ProjectBoardPage() {
  const { projectId } = useParams()
  const [quickTitle, setQuickTitle] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedTask, setSelectedTask] = useState(null)

  const {
    data: project,
    isLoading: projectLoading,
    isError: projectError,
    error: projectErrorObj,
  } = useProject(projectId)

  const {
    data: tasks = [],
    isLoading: tasksLoading,
    isError: tasksError,
    error: tasksErrorObj,
    refetch: refetchTasks,
  } = useTasks(projectId)

  const createMutation = useCreateTask(projectId)
  const updateMutation = useUpdateTask(projectId)
  const deleteMutation = useDeleteTask(projectId)
  const moveMutation = useMoveTask(projectId)

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesQuery = !query || task.title.toLowerCase().includes(query)
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter
      return matchesQuery && matchesPriority
    })
  }, [tasks, searchQuery, priorityFilter])

  async function handleQuickAdd(e) {
    e.preventDefault()
    const trimmed = quickTitle.trim()
    if (!trimmed) return

    const todoTasks = tasks
      .filter((t) => t.status === STATUS.TODO)
      .sort((a, b) => a.position - b.position)
    const lastTodo = todoTasks[todoTasks.length - 1]
    const position = calcPosition(lastTodo?.position, null)

    await createMutation.mutateAsync({
      project_id: projectId,
      title: trimmed,
      status: STATUS.TODO,
      position,
    })
    setQuickTitle('')
  }

  async function handleSaveTask(values) {
    await updateMutation.mutateAsync(values)
    setSelectedTask(null)
  }

  async function handleDeleteTask(taskId) {
    await deleteMutation.mutateAsync(taskId)
    setSelectedTask(null)
  }

  if (projectLoading) {
    return (
      <div className="py-12 flex justify-center text-[#f5c542]">
        <Spinner size="lg" />
      </div>
    )
  }

  if (projectError || !project) {
    return (
      <div className="space-y-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-indigo-200 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Proyek
        </Link>
        <div className="rounded-2xl border border-red-400/30 bg-red-950/50 p-6 text-sm text-red-200">
          Proyek tidak ditemukan atau gagal dimuat:{' '}
          {projectErrorObj?.message || 'Tidak tersedia.'}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-indigo-200/80 hover:text-[#f5c542]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Proyek
        </Link>

        <div className="flex items-center gap-3">
          <span
            className="h-4 w-4 rounded-full shrink-0"
            style={{ backgroundColor: project.color || '#6366f1' }}
            aria-hidden="true"
          />
          <h1 className="text-2xl font-bold text-white">{project.name}</h1>
        </div>
        {project.description && (
          <p className="text-sm text-indigo-200/80">{project.description}</p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <form onSubmit={handleQuickAdd} className="flex flex-1 gap-2">
          <input
            type="text"
            maxLength={200}
            placeholder="Tambah tugas baru lalu tekan Enter..."
            aria-label="Judul tugas baru"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            className="flex-1 rounded-xl border border-indigo-400/25 px-3 py-2 text-sm bg-[#1b0e52] text-white placeholder:text-indigo-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          />
          <Button
            type="submit"
            size="md"
            loading={createMutation.isPending}
            disabled={!quickTitle.trim()}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah
          </Button>
        </form>

        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-52">
            <Search
              className="h-4 w-4 text-indigo-300/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Cari tugas..."
              aria-label="Cari tugas"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-indigo-400/25 pl-9 pr-8 py-2 text-sm bg-[#1b0e52] text-white placeholder:text-indigo-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-indigo-200 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter prioritas"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-xl border border-indigo-400/25 px-3 py-2 text-sm bg-[#1b0e52] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <option value="all">Semua prioritas</option>
            <option value={PRIORITY.HIGH}>Tinggi</option>
            <option value={PRIORITY.MEDIUM}>Sedang</option>
            <option value={PRIORITY.LOW}>Rendah</option>
          </select>
        </div>
      </div>

      {tasksLoading ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3].map((col) => (
            <div
              key={col}
              className="flex-1 min-w-72 h-64 rounded-2xl border border-indigo-400/20 bg-[#1b0e52]/60 p-3 animate-pulse space-y-3"
            >
              <div className="h-4 w-24 rounded bg-[#241468]" />
              <div className="h-16 rounded-xl bg-[#241468]" />
              <div className="h-16 rounded-xl bg-[#241468]" />
            </div>
          ))}
        </div>
      ) : tasksError ? (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/50 p-6 text-center space-y-3">
          <p className="text-sm text-red-200">
            Gagal memuat tugas: {tasksErrorObj?.message || 'Terjadi kesalahan.'}
          </p>
          <Button variant="secondary" size="sm" onClick={() => refetchTasks()}>
            Coba lagi
          </Button>
        </div>
      ) : (
        <KanbanBoard
          tasks={filteredTasks}
          onMoveTask={(payload) => moveMutation.mutate(payload)}
          onTaskClick={setSelectedTask}
        />
      )}

      <TaskModal
        task={selectedTask}
        isOpen={Boolean(selectedTask)}
        onClose={() => setSelectedTask(null)}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
        saving={updateMutation.isPending}
        deleting={deleteMutation.isPending}
      />
    </div>
  )
}
