import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Flame,
  FolderKanban,
  Timer,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useDailyFocus, useStreak } from '../hooks/useStats.js'
import { useDashboardTasks } from '../hooks/useTasks.js'
import { STATUS } from '../utils/constants.js'
import { isDueToday, isOverdue, todayInTimezone } from '../utils/dates.js'
import Button from '../components/ui/Button.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import StatCard from '../components/stats/StatCard.jsx'
import PriorityBadge from '../components/tasks/PriorityBadge.jsx'
import DueBadge from '../components/tasks/DueBadge.jsx'

export default function DashboardPage() {
  const { user } = useAuth()
  const {
    data: tasks = [],
    isLoading: tasksLoading,
    isError: tasksError,
    refetch: refetchTasks,
  } = useDashboardTasks()
  const { data: dailyFocus = [], isLoading: focusLoading } = useDailyFocus(1)
  const { data: streak = 0, isLoading: streakLoading } = useStreak()

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'

  const today = todayInTimezone()
  const todayEntry = dailyFocus.find((d) => d.day === today) || dailyFocus[0]
  const todayFocusMinutes = Number(todayEntry?.total_minutes) || 0

  const dueTodayCount = tasks.filter((t) => isDueToday(t.due_date)).length
  const overdueCount = tasks.filter((t) => isOverdue(t)).length
  const doingTasks = tasks
    .filter((t) => t.status === STATUS.DOING)
    .slice(0, 5)

  const isLoading = tasksLoading || focusLoading || streakLoading

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Halo, {displayName}!</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ringkasan tugas dan fokusmu hari ini.
          </p>
        </div>

        <Link to="/projects">
          <Button variant="primary" size="sm">
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            Lihat Proyek
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            value={dueTodayCount}
            label="Deadline hari ini"
            icon={Calendar}
            accent="amber"
          />
          <StatCard
            value={overdueCount}
            label="Tugas terlambat"
            icon={AlertCircle}
            accent={overdueCount > 0 ? 'red' : 'default'}
          />
          <StatCard
            value={`${todayFocusMinutes} mnt`}
            label="Fokus hari ini"
            icon={Timer}
            accent="indigo"
          />
          <StatCard
            value={`${streak} hari`}
            label="Streak aktif"
            icon={Flame}
            accent="emerald"
          />
        </div>
      )}

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-medium">Sedang Dikerjakan (Doing)</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Maksimal 5 tugas aktif yang perlu perhatianmu.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            <span>Semua proyek</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {tasksLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-14 rounded-lg bg-slate-100 dark:bg-slate-800/60 animate-pulse"
              />
            ))}
          </div>
        ) : tasksError ? (
          <div className="py-4 text-center space-y-2">
            <p className="text-sm text-red-600 dark:text-red-400">
              Gagal memuat daftar tugas.
            </p>
            <Button variant="secondary" size="sm" onClick={() => refetchTasks()}>
              Coba lagi
            </Button>
          </div>
        ) : doingTasks.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="Belum ada tugas berstatus Doing"
            description="Pindahkan tugas ke kolom Doing di papan Kanban proyekmu untuk menampilkannya di sini."
          />
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {doingTasks.map((task) => (
              <li key={task.id}>
                <Link
                  to={`/projects/${task.project_id}`}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 -mx-2 px-2 rounded-lg transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {task.title}
                    </p>
                    {task.projects && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{
                            backgroundColor: task.projects.color || '#6366f1',
                          }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{task.projects.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <PriorityBadge priority={task.priority} />
                    <DueBadge task={task} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
