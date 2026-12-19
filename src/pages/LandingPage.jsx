import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { CheckSquare, Flame, Kanban, Menu, Timer, X } from 'lucide-react'
import HeroScene from '../components/landing/HeroScene.jsx'
import WorkflowShowcase from '../components/landing/WorkflowShowcase.jsx'
import FaqSection from '../components/landing/FaqSection.jsx'

const NAV_LINKS = [
  { href: '#cara-kerja', label: 'Cara Kerja' },
  { href: '#fitur', label: 'Fitur' },
  { href: '#faq', label: 'Pertanyaan' },
]

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0f072e] text-white">
        {/* Navbar menyatu dengan langit malam hero */}
        <header className="sticky top-0 z-40 bg-[#110738]/95 backdrop-blur-md border-b border-indigo-400/15 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 font-bold text-lg tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg px-1"
            >
              <span className="h-9 w-9 rounded-xl bg-[#f5c542] text-[#140a42] flex items-center justify-center shadow-sm">
                <CheckSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>FocusBoard</span>
            </Link>

            <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-indigo-100 hover:text-[#f5c542] transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-md px-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2.5">
              <Link
                to="/login"
                className="inline-flex items-center justify-center h-11 px-4 rounded-xl text-sm font-medium text-indigo-100 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Masuk
              </Link>

              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-[#f5c542] hover:bg-[#f7cf5e] text-[#140a42] text-sm font-semibold shadow-[0_3px_0_#b98916] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Mulai Gratis
                </Link>
              </motion.div>
            </div>

            {/* Tombol Menu Mobile */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="h-11 w-11 rounded-xl text-white hover:bg-white/10 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Drawer Navigasi Mobile */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="md:hidden overflow-hidden border-t border-indigo-400/20 bg-[#150945]"
              >
                <div className="px-4 py-4 space-y-2">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center h-11 px-3 rounded-xl text-sm font-medium text-indigo-100 hover:bg-white/10"
                    >
                      {item.label}
                    </a>
                  ))}
                  <div className="pt-2 grid grid-cols-2 gap-2.5">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center h-11 rounded-xl border border-indigo-300/30 text-sm font-medium text-white hover:bg-white/10"
                    >
                      Masuk
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center h-11 rounded-xl bg-[#f5c542] text-[#140a42] text-sm font-semibold"
                    >
                      Mulai Gratis
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="flex-1">
          <HeroScene />

          <WorkflowShowcase />

          {/* Seksi Fitur dengan Komposisi Variatif dalam Palet Indigo Gelap */}
          <section
            id="fitur"
            className="py-16 sm:py-24 bg-[#14093d] border-y border-indigo-400/15"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                className="max-w-2xl"
              >
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Dirancang untuk menyelesaikan pekerjaan, bukan sekadar mencatatnya.
                </h2>
              </motion.div>

              {/* Sorotan Utama: Timer Fokus */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-indigo-400/20 bg-[#1b0e52] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#f5c542]">
                    <Timer className="h-4 w-4" aria-hidden="true" />
                    <span>Timer Fokus Pomodoro</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Satu timer aktif yang ikut ke mana pun kamu berpindah halaman.
                  </h3>
                  <p className="text-sm sm:text-base text-indigo-100/85 leading-relaxed">
                    Mulai fokus dari modal tugas mana saja. FocusBar tetap tampil di seluruh
                    halaman aplikasi, berpindah otomatis ke mode istirahat setelah sesi selesai,
                    dan menyimpan durasi kerja ke database.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-[#271575] border border-indigo-300/25 text-white p-4 flex items-center justify-between gap-4 shadow-lg">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#f5c542]">Sedang Fokus</p>
                      <p className="text-sm font-semibold truncate">Implementasi API Proyek</p>
                    </div>
                    <span className="font-mono text-xl font-bold tabular-nums text-[#f5c542] shrink-0">
                      18:42
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Dua Kartu Pendukung Asimetris */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="rounded-3xl border border-indigo-400/20 bg-[#1b0e52] p-6 sm:p-8 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-300">
                    <Kanban className="h-4 w-4" aria-hidden="true" />
                    <span>Kanban dan Subtugas</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Seret kartu antar kolom tanpa jeda.
                  </h3>
                  <p className="text-sm sm:text-base text-indigo-100/85 leading-relaxed">
                    Pindahkan tugas antara To Do, Doing, dan Done dengan drag and drop. Tambahkan
                    checklist subtugas, filter prioritas, dan lihat penanda Terlambat secara
                    otomatis bila melewati deadline.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="rounded-3xl border border-indigo-400/20 bg-[#1b0e52] p-6 sm:p-8 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    <span>Statistik dan Streak</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Ketahui ke mana waktumu terpakai tiap minggu.
                  </h3>
                  <p className="text-sm sm:text-base text-indigo-100/85 leading-relaxed">
                    Dashboard menampilkan tugas deadline hari ini, daftar tugas yang sedang
                    dikerjakan, grafik fokus 7 hari terakhir, pembagian waktu per proyek, dan
                    streak harian.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          <FaqSection />

          {/* Penutup CTA bernuansa Twilight Indigo */}
          <section className="py-16 sm:py-20 bg-gradient-to-br from-[#160a47] via-[#261373] to-[#341c8c] text-white border-t border-indigo-400/15">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Satu papan untuk semua proyekmu.
              </h2>
              <p className="text-base sm:text-lg text-indigo-100/90 max-w-xl mx-auto">
                Buat akun dengan email, siapkan proyek pertamamu, dan mulai sesi fokus 25 menit
                hari ini.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                  <Link
                    to="/register"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#f5c542] hover:bg-[#f7cf5e] text-[#140a42] font-semibold px-7 py-3.5 text-base shadow-[0_6px_0_#b98916] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    Buat Akun Gratis
                  </Link>
                </motion.div>
                <Link
                  to="/login"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-indigo-300/35 bg-white/10 hover:bg-white/15 text-white font-semibold px-7 py-3.5 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                >
                  Masuk ke Akun
                </Link>
              </div>
            </motion.div>
          </section>
        </main>

        <footer className="border-t border-indigo-400/15 bg-[#0c0626] py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-indigo-200/80">
            <p className="font-medium text-indigo-100">
              FocusBoard. Kanban, Timer Fokus, dan Statistik Produktivitas.
            </p>
            <div className="flex items-center gap-5">
              <a href="#cara-kerja" className="hover:text-[#f5c542] transition-colors">
                Cara Kerja
              </a>
              <a href="#fitur" className="hover:text-[#f5c542] transition-colors">
                Fitur
              </a>
              <a href="#faq" className="hover:text-[#f5c542] transition-colors">
                Pertanyaan
              </a>
              <Link to="/login" className="hover:text-[#f5c542] transition-colors">
                Masuk
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
