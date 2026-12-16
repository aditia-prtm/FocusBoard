import { useState } from 'react'
import { LogOut } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext.jsx'
import Button from '../components/ui/Button.jsx'

export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleSignOut() {
    setLoggingOut(true)
    try {
      await signOut()
      toast.success('Berhasil keluar.')
    } catch {
      toast.error('Gagal keluar. Silakan coba lagi.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Masuk sebagai <span className="font-medium text-slate-700 dark:text-slate-200">{user?.email}</span>
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            loading={loggingOut}
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Keluar
          </Button>
        </header>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-2">
          <h2 className="text-lg font-medium">Autentikasi Aktif (Phase 1)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ini adalah halaman placeholder Dashboard. Layout utama, sidebar, dan manajemen proyek akan dibangun di Phase 2.
          </p>
        </section>
      </div>
    </main>
  )
}
