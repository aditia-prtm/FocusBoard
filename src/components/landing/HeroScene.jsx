import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Check, Flame, Pause, Play, RotateCcw, Timer } from 'lucide-react'

const INITIAL_DEMO_TASKS = [
  { id: 't1', title: 'Riset referensi Bab 1', status: 'done', priority: 'medium' },
  { id: 't2', title: 'Desain wireframe Kanban', status: 'doing', priority: 'high' },
  { id: 't3', title: 'Siapkan slide presentasi', status: 'todo', priority: 'low' },
]

const PRIORITY_STYLES = {
  high: 'bg-[#FF6B81]/20 text-[#FFB4C0] border-[#FF6B81]/50',
  medium: 'bg-[#F6C945]/16 text-[#F6D77A] border-[#F6C945]/45',
  low: 'bg-white/8 text-[#D3CFF7] border-white/25',
}

const PRIORITY_LABELS = {
  high: 'Tinggi',
  medium: 'Sedang',
  low: 'Rendah',
}

const STARS = [
  { top: '12%', left: '6%', size: 3, delay: 0 },
  { top: '18%', left: '22%', size: 2, delay: 1.2 },
  { top: '10%', left: '38%', size: 3, delay: 2.1 },
  { top: '30%', left: '46%', size: 2, delay: 0.6 },
  { top: '16%', left: '58%', size: 2, delay: 3 },
  { top: '8%', left: '76%', size: 3, delay: 1.8 },
  { top: '26%', left: '90%', size: 3, delay: 0.3 },
  { top: '38%', left: '12%', size: 2, delay: 2.6 },
  { top: '50%', left: '30%', size: 3, delay: 1.1 },
  { top: '64%', left: '8%', size: 2, delay: 0.9 },
  { top: '22%', left: '66%', size: 2, delay: 2.4 },
  { top: '14%', left: '93%', size: 2, delay: 1.5 },
]

function formatDemoTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function HeroScene({ onNavigate }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const backHillY = useTransform(scrollYProgress, [0, 1], [0, 32])
  const midHillY = useTransform(scrollYProgress, [0, 1], [0, 18])
  const frontHillY = useTransform(scrollYProgress, [0, 1], [0, 8])
  const previewY = useTransform(scrollYProgress, [0, 1], [0, -18])

  const [tasks, setTasks] = useState(INITIAL_DEMO_TASKS)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [buddyMessage, setBuddyMessage] = useState('Klik tugas atau mulai timer 25 menit!')

  useEffect(() => {
    if (!isRunning) return undefined
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          setBuddyMessage('Sesi fokus selesai! Istirahat 5 menit.')
          return 25 * 60
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [isRunning])

  const toggleTimer = () => {
    setIsRunning((prev) => {
      const next = !prev
      setBuddyMessage(
        next ? 'Timer berjalan! Fokus satu tugas dulu.' : 'Timer dijeda. Lanjutkan kapan saja.'
      )
      return next
    })
  }

  const resetTimer = () => {
    setIsRunning(false)
    setSecondsLeft(25 * 60)
    setBuddyMessage('Timer direset ke 25:00.')
  }

  const cycleTaskStatus = (taskId) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        const nextStatus =
          task.status === 'todo' ? 'doing' : task.status === 'doing' ? 'done' : 'todo'
        if (nextStatus === 'done') {
          setBuddyMessage(`"${task.title}" selesai!`)
        } else if (nextStatus === 'doing') {
          setBuddyMessage(`Sedang mengerjakan "${task.title}".`)
        } else {
          setBuddyMessage(`"${task.title}" kembali ke To Do.`)
        }
        return { ...task, status: nextStatus }
      })
    )
  }

  const activeTask = tasks.find((t) => t.status === 'doing') || tasks[0]
  const doneCount = tasks.filter((t) => t.status === 'done').length

  return (
    <section
      ref={heroRef}
      style={{
        background:
          'radial-gradient(680px 420px at 68% 42%, rgba(124,92,255,0.38), transparent 62%), radial-gradient(480px 320px at 6% 85%, rgba(246,201,69,0.10), transparent 60%), linear-gradient(180deg, #0C0733 0%, #1B1268 64%, #33229F 100%)',
      }}
      className="relative overflow-hidden text-white min-h-[calc(100dvh-64px)] flex flex-col justify-center pt-8 pb-28 sm:pt-10 sm:pb-32 lg:py-8 lg:pb-28"
    >
      {/* Dot matrix bermasker di sisi kanan */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1.2px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage: 'radial-gradient(ellipse 58% 58% at 68% 44%, #000 0%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse 58% 58% at 68% 44%, #000 0%, transparent 75%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Cincin orbit putus-putus berputar pelan di latar kanan */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 820 820"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none hidden md:block absolute right-8 top-4 w-[580px] h-[580px] lg:w-[680px] lg:h-[680px]"
      >
        <circle
          cx="410"
          cy="410"
          r="400"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="2"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
        <circle
          cx="410"
          cy="410"
          r="300"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
        <circle
          cx="410"
          cy="410"
          r="200"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
        <circle cx="410" cy="10" r="7" fill="#F6C945" />
        <circle cx="710" cy="410" r="5" fill="#2DD4BF" />
        <circle cx="410" cy="610" r="5" fill="#A78BFA" />
      </motion.svg>

      {/* Bintang berkelip */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STARS.map((star, idx) => (
          <motion.span
            key={idx}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-white"
          />
        ))}
      </div>

      {/* Konten Utama Hero */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Kolom Kiri */}
          <motion.div
            className="lg:col-span-6 min-w-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6C945]/12 border border-[#F6C945]/35 text-[#F6D77A] text-xs font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F6C945]" />
              Untuk mahasiswa dan project pribadi
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] leading-[1.08] font-extrabold tracking-[-0.025em] text-white">
              Selesaikan tugas tanpa drama{' '}
              <span className="relative inline-block text-[#F6C945]">
                menunda.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 -bottom-1.5 w-full h-2.5"
                >
                  <path
                    d="M2 8 Q14 0 27 8 T52 8 T77 8 T102 8 T127 8 T152 8 T177 8 T202 8 T218 8"
                    fill="none"
                    stroke="#F6C945"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#D2CDF7] max-w-lg">
              Kelompokkan tugas kuliah dan proyek pribadi di papan Kanban, nyalakan timer fokus
              Pomodoro langsung dari kartu tugas, dan pantau ritme kerjamu setiap minggu.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <motion.div
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-[#F6C945] hover:bg-[#FFD65C] text-[#1A1250] font-bold text-[15px] shadow-[0_4px_0_#C99A14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Mulai Fokus Gratis
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <a
                  href="#cara-kerja"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('cara-kerja')
                    }
                  }}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-white/6 hover:bg-white/12 text-white border border-white/28 font-bold text-[15px] shadow-[0_4px_0_rgba(8,4,40,0.6)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                >
                  Lihat Cara Kerja
                </a>
              </motion.div>
            </div>

            {/* Pill fitur singkat di bawah CTA */}
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/7 border border-white/14 text-xs font-semibold text-[#E4E0FF]">
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F6C945"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <rect x="3" y="4" width="5" height="16" rx="1.5" />
                  <rect x="10" y="4" width="5" height="10" rx="1.5" />
                  <rect x="17" y="4" width="4" height="13" rx="1.5" />
                </svg>
                Papan Kanban
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/7 border border-white/14 text-xs font-semibold text-[#E4E0FF]">
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F6C945"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="13" r="8" />
                  <path d="M12 9v4l2.5 2M9 2h6" />
                </svg>
                Timer Pomodoro
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/7 border border-white/14 text-xs font-semibold text-[#E4E0FF]">
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F6C945"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M5 20V11M12 20V4M19 20v-6" />
                </svg>
                Statistik dan streak
              </span>
            </div>
          </motion.div>

          {/* Kolom Kanan: Preview Interaktif + FocusBuddy di Atas Kartu + Chip Mengambang */}
          <motion.div
            style={{ y: previewY }}
            className="lg:col-span-6 max-w-[440px] w-full mx-auto lg:ml-auto lg:mr-0 relative mt-14 lg:mt-10"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Karakter FocusBuddy di pojok kanan atas kartu */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 84 92"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-[68px] right-5 w-[68px] h-[74px] z-20 drop-shadow-lg"
            >
              <path d="M42 22V12" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
              <path d="M42 14C30 2 18 6 20 16C30 18 38 18 42 14Z" fill="#4ADE80" />
              <path d="M42 14C54 0 68 4 64 16C54 18 46 18 42 14Z" fill="#22C55E" />
              <rect x="14" y="78" width="56" height="12" rx="6" fill="#7C6CFF" />
              <circle cx="42" cy="52" r="31" fill="#2DD4BF" stroke="#5EEAD4" strokeWidth="3" />
              <circle cx="31" cy="48" r="6" fill="#fff" />
              <circle cx="53" cy="48" r="6" fill="#fff" />
              <circle cx="32" cy="49" r="3" fill="#1A1250" />
              <circle cx="52" cy="49" r="3" fill="#1A1250" />
              <ellipse cx="22" cy="60" rx="5" ry="3" fill="#FF9EB5" opacity="0.55" />
              <ellipse cx="62" cy="60" rx="5" ry="3" fill="#FF9EB5" opacity="0.55" />
              <path
                d="M35 61Q42 68 49 61"
                fill="none"
                stroke="#1A1250"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Balon Bicara Putih di sebelah kiri FocusBuddy */}
            <motion.div
              key={buddyMessage}
              initial={{ opacity: 0, y: 4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="absolute -top-[54px] right-[100px] z-20 px-3.5 py-1.5 rounded-full bg-white text-[#1A1250] text-xs font-semibold whitespace-nowrap shadow-[0_8px_20px_rgba(5,2,30,0.35)] max-w-[215px] sm:max-w-none truncate"
            >
              {buddyMessage}
              <svg
                aria-hidden="true"
                width="10"
                height="10"
                viewBox="0 0 12 12"
                className="hidden sm:block absolute -right-1.5 top-1/2 -mt-1"
              >
                <path d="M0 0L12 6L0 12Z" fill="#fff" />
              </svg>
            </motion.div>

            {/* Kartu Preview Utama */}
            <div
              style={{
                background: 'linear-gradient(160deg, rgba(40,28,140,0.92), rgba(22,14,88,0.92))',
                boxShadow: '0 24px 60px rgba(5,2,30,0.55), 0 0 0 6px rgba(255,255,255,0.04)',
              }}
              className="relative z-10 p-4 sm:p-5 rounded-3xl border-[1.5px] border-white/22"
            >
              {/* Header Kartu */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs sm:text-sm font-bold">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F6C945]" />
                  <span>Proyek: Tugas Akhir</span>
                </span>
                <span className="flex items-center gap-2 text-xs text-[#D9D5FA] font-semibold">
                  <span>
                    {doneCount}/{tasks.length} selesai
                  </span>
                  <span className="flex gap-1" aria-hidden="true">
                    {tasks.map((_, i) => (
                      <span
                        key={i}
                        className={`w-3.5 h-1.5 rounded-[3px] transition-colors ${
                          i < doneCount ? 'bg-[#34D399]' : 'bg-white/20'
                        }`}
                      />
                    ))}
                  </span>
                </span>
              </div>

              {/* Widget Timer Fokus */}
              <div
                style={{
                  background: 'linear-gradient(135deg, rgba(124,92,255,0.42), rgba(70,48,190,0.42))',
                  boxShadow: '0 0 24px rgba(124,92,255,0.3)',
                }}
                className="mt-3.5 flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-2xl border border-[#F6C945]/40"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[#F6C945] text-xs font-bold">
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isRunning ? 'Sesi Fokus Aktif' : 'Siap Fokus'}</span>
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white truncate">
                    {activeTask.title}
                  </p>
                </div>

                <span className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em] tabular-nums text-white shrink-0">
                  {formatDemoTime(secondsLeft)}
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={toggleTimer}
                    aria-label={isRunning ? 'Jeda timer demo' : 'Mulai timer demo'}
                    className="w-11 h-11 rounded-xl bg-[#F6C945] hover:bg-[#FFD65C] text-[#1A1250] inline-flex items-center justify-center transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    {isRunning ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 ml-0.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetTimer}
                    aria-label="Atur ulang timer demo"
                    className="w-11 h-11 rounded-xl bg-white/12 hover:bg-white/20 text-white inline-flex items-center justify-center transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Daftar Tugas Interaktif */}
              <p className="mt-3.5 mb-2 text-xs text-[#C9C3F2]">
                Klik kartu untuk memindahkan status:
              </p>
              <div className="flex flex-col gap-2">
                <AnimatePresence initial={false}>
                  {tasks.map((task) => {
                    const isDone = task.status === 'done'
                    const isDoing = task.status === 'doing'
                    return (
                      <motion.button
                        key={task.id}
                        type="button"
                        layout
                        onClick={() => cycleTaskStatus(task.id)}
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left font-semibold text-xs sm:text-[13px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                          isDoing
                            ? 'border-[#F6C945]/60 bg-[#F6C945]/8 shadow-[0_0_0_2px_rgba(246,201,69,0.08)]'
                            : 'border-white/10 bg-white/4 hover:bg-white/9'
                        }`}
                      >
                        {isDone ? (
                          <span className="w-5 h-5 rounded-full bg-[#34D399] inline-flex items-center justify-center shrink-0">
                            <Check className="h-3 w-3 text-[#0B3B2C]" strokeWidth={3} aria-hidden="true" />
                          </span>
                        ) : isDoing ? (
                          <span className="w-5 h-5 rounded-full border-2 border-[#F6C945] inline-flex items-center justify-center shrink-0">
                            <span className="w-2 h-2 rounded-full bg-[#F6C945]" />
                          </span>
                        ) : (
                          <span className="w-5 h-5 rounded-md border-2 border-white/45 shrink-0" />
                        )}

                        <span
                          className={`flex-1 truncate ${
                            isDone ? 'line-through text-[#B9B2F0]' : 'text-white'
                          }`}
                        >
                          {task.title}
                        </span>

                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${PRIORITY_STYLES[task.priority]}`}
                        >
                          {PRIORITY_LABELS[task.priority]}
                        </span>

                        <span
                          className={`w-11 text-right text-[11px] font-extrabold tracking-[0.06em] uppercase shrink-0 ${
                            isDone
                              ? 'text-[#6EE7B7]'
                              : isDoing
                                ? 'text-[#F6C945]'
                                : 'text-[#C9C3F2]'
                          }`}
                        >
                          {task.status}
                        </span>
                      </motion.button>
                    )
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Chip Mengambang Kiri Bawah (Streak Preview) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block absolute -left-12 -bottom-7 z-20 px-3.5 py-2.5 rounded-2xl bg-[#1A126E]/90 border border-white/18 shadow-[0_12px_28px_rgba(5,2,30,0.45)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#F6C945] inline-flex items-center justify-center text-[#1A1250]">
                  <Flame className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] text-[#D2CDF7]">Streak</span>
                  <span className="block text-sm font-extrabold text-white">5 hari</span>
                </div>
              </div>
              <div className="flex gap-1 mt-2" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                  <span
                    key={idx}
                    className={`w-2 h-2 rounded-full ${
                      idx < 5 ? 'bg-[#F6C945]' : 'bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Chip Mengambang Kanan Bawah (Mini Histogram Preview) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 3, ease: 'easeInOut' }}
              className="hidden md:block absolute -right-4 -bottom-8 z-20 px-3.5 py-2.5 rounded-2xl bg-[#1A126E]/90 border border-white/18 shadow-[0_12px_28px_rgba(5,2,30,0.45)]"
            >
              <span className="block text-[11px] text-[#D2CDF7]">Waktu fokus 7 hari</span>
              <div className="flex items-end gap-1 h-7 mt-1.5" aria-hidden="true">
                {[12, 19, 9, 24, 15, 27, 11].map((h, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${h}px` }}
                    className={`w-2 rounded-[3px] ${
                      idx === 6 ? 'bg-[#F6C945]' : 'bg-[#8F82F5]'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bukit Berlapis dengan Parallax Scroll di Bawah Hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] sm:h-[145px]">
        <motion.svg
          style={{ y: backHillY }}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <path
            d="M0 120 C240 60 480 60 720 110 S1200 170 1440 90 L1440 220 L0 220Z"
            fill="#2E1F9A"
            opacity="0.55"
          />
        </motion.svg>

        <motion.svg
          style={{ y: midHillY }}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <path
            d="M0 150 C300 100 560 170 840 140 S1260 90 1440 130 L1440 220 L0 220Z"
            fill="#3B27B0"
            opacity="0.8"
          />
        </motion.svg>

        <motion.svg
          style={{ y: frontHillY }}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <path
            d="M0 185 C260 150 520 200 800 180 S1240 160 1440 175 L1440 220 L0 220Z"
            fill="#4B35C9"
          />
        </motion.svg>
      </div>
    </section>
  )
}
