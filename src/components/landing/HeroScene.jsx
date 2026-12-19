import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Check, Pause, Play, RotateCcw, Timer } from 'lucide-react'

const INITIAL_DEMO_TASKS = [
  { id: 't1', title: 'Riset referensi Bab 1', status: 'done', priority: 'medium', tag: 'Skripsi' },
  { id: 't2', title: 'Desain wireframe Kanban', status: 'doing', priority: 'high', tag: 'FocusBoard' },
  { id: 't3', title: 'Siapkan slide presentasi', status: 'todo', priority: 'low', tag: 'Kuliah' },
]

const PRIORITY_STYLES = {
  high: 'bg-red-500/20 text-red-200 border-red-400/30',
  medium: 'bg-amber-400/20 text-amber-200 border-amber-300/30',
  low: 'bg-slate-400/20 text-slate-200 border-slate-300/30',
}

const PRIORITY_LABELS = {
  high: 'Tinggi',
  medium: 'Sedang',
  low: 'Rendah',
}

function formatDemoTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function HeroScene() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Parallax vertikal untuk bukit berlapis agar terasa hidup saat di-scroll
  const backHillY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const midHillY = useTransform(scrollYProgress, [0, 1], [0, 28])
  const frontHillY = useTransform(scrollYProgress, [0, 1], [0, 12])
  const previewY = useTransform(scrollYProgress, [0, 1], [0, -24])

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
          setBuddyMessage('Sesi fokus selesai! Waktunya istirahat 5 menit.')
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
      className="relative overflow-hidden bg-gradient-to-b from-[#110738] via-[#211066] to-[#341c8c] text-white pt-12 pb-32 sm:pt-16 sm:pb-40 lg:pt-20 lg:pb-48"
    >
      {/* Cahaya atmosfer halus di belakang area preview untuk memisahkan kedalaman */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
      />

      {/* Titik bintang tipis di langit malam */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute top-12 left-[8%] h-1 w-1 rounded-full bg-white/50" />
        <span className="absolute top-24 left-[22%] h-1.5 w-1.5 rounded-full bg-amber-300/60" />
        <span className="absolute top-16 right-[32%] h-1 w-1 rounded-full bg-white/40" />
        <span className="absolute top-36 right-[10%] h-1.5 w-1.5 rounded-full bg-indigo-200/50" />
        <span className="absolute top-52 left-[45%] h-1 w-1 rounded-full bg-amber-200/50" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Kolom Kiri: Headline, Copy, dan CTA Utama */}
          <motion.div
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white">
              Selesaikan tugas tanpa drama menunda.
            </h1>

            <p className="text-base sm:text-lg text-indigo-100/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Kelompokkan tugas kuliah dan proyek pribadi di papan Kanban, nyalakan timer fokus
              Pomodoro langsung dari kartu tugas, dan pantau ritme kerjamu setiap minggu.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <motion.div
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/register"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#f5c542] hover:bg-[#f7cf5e] text-[#140a42] font-semibold px-7 py-3.5 text-base shadow-[0_6px_0_#b98916] active:shadow-[0_2px_0_#b98916] active:translate-y-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a0d4f]"
                >
                  Mulai Fokus Gratis
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="w-full sm:w-auto"
              >
                <a
                  href="#cara-kerja"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-indigo-300/35 bg-[#2a177a]/80 hover:bg-[#341f8f] text-white font-semibold px-7 py-3.5 text-base shadow-[0_6px_0_#13093d] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a0d4f]"
                >
                  Lihat Cara Kerja
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Kolom Kanan: Preview Interaktif FocusBoard + Karakter FocusBuddy */}
          <motion.div
            style={{ y: previewY }}
            className="lg:col-span-6 relative flex flex-col items-center lg:items-end"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Kartu Preview Aplikasi Interaktif */}
            <div className="w-full max-w-md rounded-3xl border-2 border-indigo-300/25 bg-[#1b0e54]/95 p-4 sm:p-5 shadow-2xl">
              {/* Bar Atas Mini App */}
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-indigo-400/20">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="text-xs font-semibold tracking-wide text-indigo-100">
                    Proyek: Tugas Akhir
                  </span>
                </div>
                <span className="text-xs font-medium text-indigo-200">
                  {doneCount}/{tasks.length} selesai
                </span>
              </div>

              {/* Widget Timer Fokus Interaktif */}
              <div className="mt-4 rounded-2xl bg-[#271575] border border-indigo-400/25 p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-amber-300">
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isRunning ? 'Sesi Fokus Aktif' : 'Siap Fokus'}</span>
                  </div>
                  <p className="text-xs text-indigo-100 truncate mt-0.5">{activeTask.title}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-lg font-bold tabular-nums text-white">
                    {formatDemoTime(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={toggleTimer}
                    aria-label={isRunning ? 'Jeda timer demo' : 'Mulai timer demo'}
                    className="h-11 w-11 rounded-xl bg-[#f5c542] hover:bg-[#f7cf5e] text-[#140a42] flex items-center justify-center transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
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
                    aria-label="Reset timer demo"
                    className="h-11 w-11 rounded-xl bg-indigo-900/80 hover:bg-indigo-800 text-indigo-100 flex items-center justify-center transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Daftar Tugas Mini Interaktif (klik untuk ubah status) */}
              <div className="mt-4 space-y-2.5">
                <p className="text-[11px] font-medium text-indigo-200/80">
                  Klik kartu untuk memindahkan status:
                </p>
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
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className={`w-full text-left rounded-xl border p-3 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                          isDone
                            ? 'bg-emerald-950/40 border-emerald-400/30 opacity-80'
                            : isDoing
                              ? 'bg-indigo-900/70 border-amber-300/50'
                              : 'bg-[#23126b] border-indigo-400/20 hover:border-indigo-300/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`h-5 w-5 rounded-md flex items-center justify-center shrink-0 border ${
                              isDone
                                ? 'bg-emerald-500 border-emerald-400 text-white'
                                : isDoing
                                  ? 'bg-amber-400 border-amber-300 text-[#140a42]'
                                  : 'border-indigo-300/40 text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span
                            className={`text-sm font-medium truncate ${
                              isDone ? 'line-through text-indigo-200/70' : 'text-white'
                            }`}
                          >
                            {task.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${PRIORITY_STYLES[task.priority]}`}
                          >
                            {PRIORITY_LABELS[task.priority]}
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-200 px-1.5">
                            {task.status}
                          </span>
                        </div>
                      </motion.button>
                    )
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Karakter FocusBuddy + Balon Bicara Dinamis */}
            <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-12 sm:-left-6 lg:-left-10 flex items-end gap-3 z-20">
              <motion.div
                whileHover={{ y: -4, rotate: -3 }}
                transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                className="relative shrink-0"
              >
                <svg
                  width="84"
                  height="88"
                  viewBox="0 0 84 88"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-lg"
                >
                  {/* Tunas daun fokus */}
                  <path
                    d="M42 22 C42 12, 54 6, 58 10 C60 16, 48 22, 42 22 Z"
                    fill="#34d399"
                  />
                  <path
                    d="M42 22 C42 14, 30 9, 27 13 C25 18, 36 22, 42 22 Z"
                    fill="#10b981"
                  />
                  <rect x="40" y="20" width="4" height="8" rx="2" fill="#059669" />

                  {/* Jubah kecil */}
                  <path d="M18 52 L10 74 L74 74 L66 52 Z" fill="#6366f1" />

                  {/* Badan bulat */}
                  <circle cx="42" cy="52" r="26" fill="#2dd4bf" />
                  <circle cx="42" cy="52" r="22" fill="#14b8a6" />

                  {/* Tangan kecil */}
                  <rect x="10" y="48" width="10" height="6" rx="3" fill="#2dd4bf" />
                  <rect x="64" y="48" width="10" height="6" rx="3" fill="#2dd4bf" />

                  {/* Mata */}
                  <circle cx="34" cy="48" r="5" fill="#ffffff" />
                  <circle cx="50" cy="48" r="5" fill="#ffffff" />
                  <circle cx="35" cy="48" r="2.6" fill="#140a42" />
                  <circle cx="51" cy="48" r="2.6" fill="#140a42" />

                  {/* Senyum */}
                  <path
                    d="M36 58 Q42 63 48 58"
                    stroke="#140a42"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </motion.div>

              <motion.div
                key={buddyMessage}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="relative max-w-[230px] rounded-2xl bg-white text-[#140a42] px-3.5 py-2.5 text-xs font-semibold shadow-lg"
              >
                {buddyMessage}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bukit Berlapis dengan Parallax Scroll di Bawah Hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-44">
        <motion.svg
          style={{ y: backHillY }}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <path
            d="M0,110 C280,20 560,150 920,85 C1180,38 1340,90 1440,65 L1440,220 L0,220 Z"
            fill="#291678"
          />
        </motion.svg>

        <motion.svg
          style={{ y: midHillY }}
          viewBox="0 0 1440 190"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-[85%]"
        >
          <path
            d="M0,95 C320,165 640,35 1020,105 C1240,145 1370,85 1440,95 L1440,190 L0,190 Z"
            fill="#3a23a3"
          />
        </motion.svg>

        <motion.svg
          style={{ y: frontHillY }}
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-[65%]"
        >
          <path
            d="M0,70 C360,15 760,120 1120,55 C1290,25 1390,55 1440,48 L1440,140 L0,140 Z"
            fill="#4e34c4"
          />
        </motion.svg>
      </div>
    </section>
  )
}
