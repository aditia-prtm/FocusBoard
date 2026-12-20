import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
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
    error: tasksErrorObj,
    refetch: refetchTasks,
  } = useDashboardTasks()
  const {
    data: dailyFocus = [],
    isLoading: focusLoading,
    isError: focusError,
    refetch: refetchFocus,
  } = useDailyFocus(1)
  const {
    data: streak = 0,
    isLoading: streakLoading,
    isError: streakError,
    refetch: refetchStreak,
  } = useStreak()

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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-r from-[#1b0e52] via-[#23126b] to-[#2c1782] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Halo, {displayName}!</h1>
          <p className="text-sm text-indigo-200/85 mt-0.5">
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
              className="h-24 rounded-2xl border border-indigo-400/20 bg-[#1b0e52] animate-pulse"
            />
          ))}
        </div>
      ) : focusError || streakError ? (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/50 p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-red-200">
            Gagal memuat ringkasan statistik hari ini.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              refetchFocus()
              refetchStreak()
            }}
          >
            Coba lagi
          </Button>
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

      <section className="rounded-2xl border border-indigo-400/20 bg-[#1b0e52] p-5 shadow-md space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-white">Sedang Dikerjakan (Doing)</h2>
            <p className="text-xs text-indigo-200/75">
              Maksimal 5 tugas aktif yang perlu perhatianmu.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#f5c542] hover:text-[#f7cf5e]"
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
                className="h-14 rounded-xl bg-[#241468] animate-pulse"
              />
            ))}
          </div>
        ) : tasksError ? (
          <div className="py-4 text-center space-y-2">
            <p className="text-sm text-red-300">
              Gagal memuat daftar tugas: {tasksErrorObj?.message || 'Periksa koneksi atau konfigurasi Supabase.'}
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
        ) : focusError || streakError ? (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/50 p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-red-200">
            Gagal memuat ringkasan statistik hari ini.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              refetchFocus()
              refetchStreak()
            }}
          >
            Coba lagi
          </Button>
        </div>
      ) : (
          <ul className="divide-y divide-indigo-400/15">
            {doingTasks.map((task) => (
              <li key={task.id}>
                <Link
                  to={`/projects/${task.project_id}`}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 hover:bg-[#241468]/70 -mx-2 px-2 rounded-xl transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium text-white truncate">
                      {task.title}
                    </p>
                    {task.projects && (
                      <div className="flex items-center gap-1.5 text-xs text-indigo-200/75">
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
    </motion.div>
  )
}
