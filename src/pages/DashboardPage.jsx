import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  Flame,
  FolderKanban,
  Play,
  Timer,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useFocusTimer } from '../contexts/FocusTimerContext.jsx'
import { useProfile } from '../hooks/useProfile.js'
import { useDailyFocus, useStreak } from '../hooks/useStats.js'
import { useDashboardTasks } from '../hooks/useTasks.js'
import { STATUS, TIMEZONE } from '../utils/constants.js'
import { isDueToday, isOverdue, todayInTimezone } from '../utils/dates.js'
import Button from '../components/ui/Button.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import StatCard from '../components/stats/StatCard.jsx'
import PriorityBadge from '../components/tasks/PriorityBadge.jsx'
import DueBadge from '../components/tasks/DueBadge.jsx'

function formatTodayHeader() {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: TIMEZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
    .format(new Date())
    .toUpperCase()
}

function DashboardMascot({ className = '' }) {
  return (
    <svg viewBox="0 0 64 72" aria-hidden="true" className={className}>
      <path d="M32 14c-2-8-10-10-16-8 2 6 8 9 16 8zM32 14c2-8 10-10 16-8-2 6-8 9-16 8z" fill="#2fd27a" />
      <circle cx="32" cy="38" r="22" fill="#3fe0c5" />
      <circle cx="24" cy="36" r="3" fill="#0d0824" />
      <circle cx="40" cy="36" r="3" fill="#0d0824" />
      <path d="M26 45q6 5 12 0" stroke="#0d0824" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="63" rx="14" ry="4" fill="#6c5ce7" />
    </svg>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: profile } = useProfile()
  const { startFocus } = useFocusTimer()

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
    profile?.full_name ||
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

  const firstActionableTask = doingTasks[0] || tasks[0]
  const isLoading = tasksLoading || focusLoading || streakLoading

  function handlePrimaryFocus() {
    if (firstActionableTask) {
      startFocus(firstActionableTask)
    } else {
      navigate('/projects')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 sm:space-y-5"
    >
      {/* Hero Greeting Card */}
      <section
        style={{
          background: 'linear-gradient(135deg, #2a1f8f, #1a1150)',
        }}
        className="relative rounded-[22px] sm:rounded-3xl border border-[#3b2cb0] p-4 sm:p-8 lg:px-9 lg:py-8 flex items-center justify-between gap-6"
      >
        {/* Maskot kecil di pojok kanan atas pada mobile */}
        <DashboardMascot className="sm:hidden absolute right-3.5 top-3 w-16 h-[72px] pointer-events-none" />

        <div className="flex flex-col gap-2 sm:gap-3 max-w-[520px] pr-16 sm:pr-0">
          <div className="text-[11px] sm:text-xs font-bold tracking-[1.4px] sm:tracking-[1.6px] text-[#3fe0c5]">
            {formatTodayHeader()}
          </div>

          <h1 className="text-[26px] sm:text-[38px] lg:text-[42px] leading-[1.1] font-extrabold tracking-tight text-white">
            Halo, <span className="text-[#f5c542]">{displayName}</span>!
          </h1>

          <p className="text-[13px] sm:text-base leading-relaxed text-[#d6d0fa]">
            {overdueCount > 0 ? (
              <>
                Ada <b className="text-[#ff8fab]">{overdueCount} tugas terlambat</b>. Mulai satu
                sesi fokus 25 menit untuk mengejarnya.
              </>
            ) : dueTodayCount > 0 ? (
              <>
                Ada <b className="text-[#f5c542]">{dueTodayCount} tugas deadline hari ini</b>.
                Pilih satu dan mulai sesi fokusmu.
              </>
            ) : (
              'Semua aman terkendali. Pilih satu tugas dan mulai sesi fokus.'
            )}
          </p>

          <div className="flex flex-wrap gap-3 mt-1 sm:mt-2">
            <button
              type="button"
              onClick={handlePrimaryFocus}
              className="inline-flex items-center gap-2 h-11 sm:h-12 px-5 sm:px-6 rounded-[14px] bg-[#f5c542] hover:bg-[#ffd45f] text-[#1a1040] font-bold text-[15px] shadow-[0_4px_0_#c99a1c] active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Mulai Fokus</span>
            </button>

            <Link
              to="/projects"
              className="hidden sm:inline-flex items-center gap-2 h-12 px-5 rounded-[14px] bg-[#1a1150] hover:bg-[#24186d] text-white border border-[#3b2cb0] font-bold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
            >
              Lihat Proyek
            </Link>
          </div>
        </div>

        {/* Maskot + Balon Bicara di Tablet/Desktop */}
        <div className="hidden sm:flex flex-col items-center gap-1.5 shrink-0">
          <div className="bg-white text-[#1a1040] text-[13px] font-semibold px-3.5 py-2 rounded-full shadow-md whitespace-nowrap">
            Mulai dari yang kecil, yuk!
          </div>
          <DashboardMascot className="w-[104px] h-[116px]" />
        </div>
      </section>

      {/* 4 Kartu Ringkasan */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-24 sm:h-32 rounded-[18px] sm:rounded-[20px] border border-[#2f2380] bg-[#1a1150] animate-pulse"
            />
          ))}
        </div>
      ) : focusError || streakError ? (
        <div className="rounded-[20px] border border-[#7a2a5a] bg-[#2b1040] p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#f0c6d6]">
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
        <section aria-label="Ringkasan" className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          <StatCard
            value={dueTodayCount}
            label="Deadline hari ini"
            icon={Calendar}
            accent="amber"
          />
          <StatCard
            value={overdueCount}
            label="Tugas terlambat"
            icon={Clock}
            accent={overdueCount > 0 ? 'red' : 'default'}
          />
          <StatCard
            value={todayFocusMinutes}
            unit="mnt"
            label="Fokus hari ini"
            icon={Timer}
            accent="indigo"
          />
          <StatCard
            value={streak}
            unit="hari"
            label="Streak aktif"
            icon={Flame}
            accent="emerald"
            streakDots={streak}
          />
        </section>
      )}

      {/* Daftar Sedang Dikerjakan (Doing) */}
      <section className="rounded-[22px] sm:rounded-3xl bg-[#1a1150] border border-[#2f2380] p-4 sm:p-6 lg:px-7 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[17px] sm:text-xl font-extrabold tracking-tight text-white">
              Sedang Dikerjakan
            </h2>
            <p className="hidden sm:block text-sm text-[#c9c2f5] mt-1">
              Maksimal 5 tugas aktif yang perlu perhatianmu.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-xs sm:text-sm font-bold text-[#f5c542] hover:text-[#ffd45f] shrink-0"
          >
            <span className="sm:hidden">Semua →</span>
            <span className="hidden sm:inline">Semua proyek →</span>
          </Link>
        </div>

        {tasksLoading ? (
          <div className="space-y-2.5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-16 rounded-2xl bg-[#120a35] border border-[#3b2cb0] animate-pulse"
              />
            ))}
          </div>
        ) : tasksError ? (
          <div className="py-4 text-center space-y-2">
            <p className="text-sm text-[#ff8fab]">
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
            actionLabel="Buka Proyek"
            onAction={() => navigate('/projects')}
          />
        ) : (
          <ul className="space-y-2.5">
            {doingTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 sm:gap-4 p-3 sm:px-4 sm:py-3.5 rounded-[14px] sm:rounded-2xl bg-[#120a35] border border-[#3b2cb0]"
              >
                <span className="hidden sm:grid w-7 h-7 rounded-full border-[2.5px] border-[#f5c542] place-items-center shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f5c542]" />
                </span>

                <Link
                  to={`/projects/${task.project_id}`}
                  className="flex-1 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] rounded-lg"
                >
                  <p className="text-[15px] sm:text-base font-bold text-white truncate group-hover:text-[#f5c542] transition-colors">
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {task.projects && (
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-[#c9c2f5]">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: task.projects.color || '#8b7cff' }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{task.projects.name}</span>
                      </span>
                    )}
                    <div className="flex sm:hidden items-center gap-1.5">
                      <PriorityBadge priority={task.priority} />
                      <DueBadge task={task} />
                    </div>
                  </div>
                </Link>

                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <PriorityBadge priority={task.priority} />
                  <DueBadge task={task} />
                </div>

                <button
                  type="button"
                  onClick={() => startFocus(task)}
                  aria-label={`Mulai fokus pada ${task.title}`}
                  title={`Mulai fokus: ${task.title}`}
                  className="w-11 h-11 rounded-full bg-[#f5c542] hover:bg-[#ffd45f] text-[#1a1040] grid place-items-center shrink-0 shadow-[0_3px_0_#c99a1c] active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </motion.div>
  )
}
