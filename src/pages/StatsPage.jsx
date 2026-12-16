import { useNavigate } from 'react-router-dom'
import { BarChart3, CheckCircle2, Flame, Timer } from 'lucide-react'
import {
  useCompletedCount,
  useDailyFocus,
  useFocusByProject,
  useStreak,
} from '../hooks/useStats.js'
import Button from '../components/ui/Button.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import FocusChart from '../components/stats/FocusChart.jsx'
import ProjectFocusChart from '../components/stats/ProjectFocusChart.jsx'
import StatCard from '../components/stats/StatCard.jsx'

export default function StatsPage() {
  const navigate = useNavigate()
  const {
    data: dailyFocus = [],
    isLoading: dailyLoading,
    isError: dailyError,
    refetch: refetchDaily,
  } = useDailyFocus(7)
  const {
    data: byProject = [],
    isLoading: projectLoading,
    isError: projectError,
    refetch: refetchProject,
  } = useFocusByProject(7)
  const {
    data: completedCount = 0,
    isLoading: completedLoading,
    isError: completedError,
    refetch: refetchCompleted,
  } = useCompletedCount(7)
  const {
    data: streak = 0,
    isLoading: streakLoading,
    isError: streakError,
    refetch: refetchStreak,
  } = useStreak()

  const isLoading =
    dailyLoading || projectLoading || completedLoading || streakLoading
  const isError = dailyError || projectError || completedError || streakError

  const totalMinutes7d = dailyFocus.reduce(
    (sum, row) => sum + (Number(row.total_minutes) || 0),
    0
  )

  const isAllEmpty =
    !isLoading &&
    !isError &&
    totalMinutes7d === 0 &&
    completedCount === 0 &&
    streak === 0

  function handleRetry() {
    refetchDaily()
    refetchProject()
    refetchCompleted()
    refetchStreak()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Statistik</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Pantau waktu fokus dan penyelesaian tugas dalam 7 hari terakhir.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
              />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse" />
            <div className="h-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse" />
          </div>
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-6 text-center space-y-3">
          <p className="text-sm text-red-700 dark:text-red-300">
            Gagal memuat data statistik.
          </p>
          <Button variant="secondary" size="sm" onClick={handleRetry}>
            Coba lagi
          </Button>
        </div>
      ) : isAllEmpty ? (
        <EmptyState
          icon={BarChart3}
          title="Mulai sesi fokus pertamamu"
          description="Selesaikan tugas atau jalankan timer fokus pada tugasmu untuk melihat grafik produktivitas di sini."
          actionLabel="Buka Proyek"
          onAction={() => navigate('/projects')}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              value={`${totalMinutes7d} mnt`}
              label="Total fokus (7 hari)"
              icon={Timer}
              accent="indigo"
            />
            <StatCard
              value={completedCount}
              label="Tugas selesai minggu ini"
              icon={CheckCircle2}
              accent="emerald"
            />
            <StatCard
              value={`${streak} hari`}
              label="Streak saat ini"
              icon={Flame}
              accent="amber"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FocusChart data={dailyFocus} />
            <ProjectFocusChart data={byProject} />
          </div>
        </>
      )}
    </div>
  )
}
