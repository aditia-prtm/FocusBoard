import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  CheckSquare,
  Kanban,
  Moon,
  Sun,
  Timer,
} from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext.jsx'
import Button from '../components/ui/Button.jsx'

const FEATURES = [
  {
    icon: Kanban,
    title: 'Papan Kanban per Proyek',
    description:
      'Kelompokkan tugas kuliah atau project pribadi ke kolom To Do, Doing, dan Done lengkap dengan prioritas dan deadline.',
  },
  {
    icon: Timer,
    title: 'Timer Fokus Pomodoro',
    description:
      'Mulai sesi fokus langsung dari kartu tugas. Durasi tercatat otomatis meski kamu berpindah tab atau memuat ulang halaman.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard & Statistik',
    description:
      'Pantau total waktu fokus 7 hari terakhir, pembagian waktu per proyek, tugas selesai, dan jaga streak harianmu.',
  },
]

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
            <span className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <CheckSquare className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>FocusBoard</span>
          </Link>

          <nav className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Masuk
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm">
                Daftar
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center rounded-full border border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
              Produktivitas terarah untuk tugas &amp; project
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Atur tugas dengan Kanban, selesaikan dengan Timer Fokus.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              FocusBoard membantu kamu memisahkan tugas per proyek, mulai bekerja tanpa distraksi, dan melihat ke mana waktumu dihabiskan setiap minggu.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link to="/register" className="w-full sm:w-auto">
                <Button variant="primary" className="w-full sm:w-auto px-6 py-2.5">
                  Mulai Gratis
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/login" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto px-6 py-2.5">
                  Sudah Punya Akun
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-3"
                >
                  <div className="h-10 w-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-medium">{feature.title}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        FocusBoard &mdash; Kanban, Timer Fokus, dan Statistik Produktivitas
      </footer>
    </div>
  )
}
