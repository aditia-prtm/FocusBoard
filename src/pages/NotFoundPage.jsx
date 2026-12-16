import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
      <div className="max-w-md w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm text-center space-y-4">
        <p className="text-4xl font-semibold text-indigo-600 dark:text-indigo-400">
          404
        </p>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Halaman tidak ditemukan
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Maaf, alamat yang kamu tuju tidak tersedia.
        </p>
        <Link to="/" className="inline-block">
          <Button variant="primary">Kembali ke Beranda</Button>
        </Link>
      </div>
    </main>
  )
}
