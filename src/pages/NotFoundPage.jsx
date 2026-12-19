import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0f072e] text-white p-6">
      <div className="max-w-md w-full rounded-2xl border border-indigo-400/20 bg-[#1b0e52] p-8 shadow-xl text-center space-y-4">
        <p className="text-4xl font-bold text-[#f5c542]">404</p>
        <h1 className="text-xl font-semibold text-white">
          Halaman tidak ditemukan
        </h1>
        <p className="text-sm text-indigo-200/80">
          Maaf, alamat yang kamu tuju tidak tersedia.
        </p>
        <Link to="/" className="inline-block">
          <Button variant="primary">Kembali ke Beranda</Button>
        </Link>
      </div>
    </main>
  )
}
