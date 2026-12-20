import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Statistik</h1>
        <p className="text-sm text-[#c9c2f5] mt-1">
          Pantau waktu fokus dan penyelesaian tugas dalam 7 hari terakhir.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 rounded-[20px] border border-[#2f2380] bg-[#1a1150] animate-pulse"
              />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-80 rounded-3xl border border-[#2f2380] bg-[#1a1150] animate-pulse" />
            <div className="h-80 rounded-3xl border border-[#2f2380] bg-[#1a1150] animate-pulse" />
          </div>
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/50 p-6 text-center space-y-3">
          <p className="text-sm text-red-200">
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
              value={totalMinutes7d}
              unit="mnt"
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
              value={streak}
              unit="hari"
              label="Streak saat ini"
              icon={Flame}
              accent="amber"
              streakDots={streak}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FocusChart data={dailyFocus} />
            <ProjectFocusChart data={byProject} />
          </div>
        </>
      )}
    </motion.div>
  )
}
