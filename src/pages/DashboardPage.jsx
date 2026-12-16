import { Link } from 'react-router-dom'
import { FolderKanban } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext.jsx'
import Button from '../components/ui/Button.jsx'

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Selamat datang,{' '}
          <span className="font-medium text-slate-700 dark:text-slate-200">
            {user?.email}
          </span>
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Ringkasan Produktivitas</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ringkasan tugas hari ini, waktu fokus, dan streak akan dilengkapi di Phase 7. Untuk sekarang, kamu sudah bisa mengelola proyek di menu Proyek.
          </p>
        </div>

        <Link to="/projects" className="inline-block">
          <Button variant="primary" size="sm">
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            Buka Daftar Proyek
          </Button>
        </Link>
      </section>
    </div>
  )
}
