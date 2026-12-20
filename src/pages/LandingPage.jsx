import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Flame, Kanban, Menu, Timer, X } from 'lucide-react'
import HeroScene from '../components/landing/HeroScene.jsx'
import WorkflowShowcase from '../components/landing/WorkflowShowcase.jsx'
import FaqSection from '../components/landing/FaqSection.jsx'

const NAV_LINKS = [
  { id: 'cara-kerja', label: 'Cara Kerja' },
  { id: 'fitur', label: 'Fitur' },
  { id: 'faq', label: 'Pertanyaan' },
]

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = useCallback((sectionId) => {
    setMobileMenuOpen(false)
    const target = document.getElementById(sectionId)
    if (!target) return
    const headerOffset = 64
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }, [])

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
      <div className="min-h-screen flex flex-col bg-[#0C0733] text-white">
        {/* Navbar ringkas & proporsional menyatu dengan langit malam hero */}
        <header className="sticky top-0 z-40 bg-[#0C0733]/80 backdrop-blur-md border-b border-white/8 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <Link
              to="/"
              aria-label="FocusBoard Beranda"
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg px-1 py-1"
            >
              <img
                src="/logo-horizontal-dark.png"
                alt="FocusBoard"
                width={168}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className="text-sm font-semibold text-[#E4E0FF] hover:text-[#F6C945] transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-md px-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/login"
                className="inline-flex items-center justify-center text-sm font-semibold text-[#E4E0FF] hover:text-[#F6C945] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-md px-2 py-2"
              >
                Masuk
              </Link>

              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-[#F6C945] hover:bg-[#FFD65C] text-[#1A1250] text-sm font-bold shadow-[0_3px_0_#C99A14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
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

          {/* Drawer Navigasi Mobile (overlay tanpa menggeser konten di bawahnya) */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="md:hidden absolute top-full inset-x-0 z-50 border-b border-white/15 bg-[#120A45]/95 backdrop-blur-md shadow-2xl"
              >
                <div className="px-4 py-4 space-y-2">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.id)
                      }}
                      className="flex items-center h-11 px-3 rounded-xl text-sm font-semibold text-[#E4E0FF] hover:bg-white/10"
                    >
                      {item.label}
                    </a>
                  ))}
                  <div className="pt-2 grid grid-cols-2 gap-2.5">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center h-11 rounded-xl border border-white/25 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      Masuk
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center h-11 rounded-xl bg-[#F6C945] text-[#1A1250] text-sm font-bold"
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
          <HeroScene onNavigate={scrollToSection} />

          <WorkflowShowcase />

          {/* Seksi Fitur menyambung mulus dengan gaya kartu glass-indigo seperti hero */}
          <section
            id="fitur"
            style={{
              background:
                'radial-gradient(600px 360px at 82% 30%, rgba(124,92,255,0.22), transparent 65%), linear-gradient(180deg, #1A105C 0%, #140B4B 50%, #191059 100%)',
            }}
            className="py-16 sm:py-24"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                className="max-w-2xl"
              >
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Dirancang untuk menyelesaikan pekerjaan, bukan sekadar mencatatnya.
                </h2>
              </motion.div>

              {/* Sorotan Utama: Timer Fokus */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                style={{
                  background:
                    'linear-gradient(160deg, rgba(40,28,140,0.78), rgba(22,14,88,0.88))',
                  boxShadow: '0 20px 50px rgba(5,2,30,0.4)',
                }}
                className="rounded-3xl border border-white/18 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F6C945]">
                    <Timer className="h-4 w-4" aria-hidden="true" />
                    <span>Timer Fokus Pomodoro</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Satu timer aktif yang ikut ke mana pun kamu berpindah halaman.
                  </h3>
                  <p className="text-sm sm:text-base text-[#D2CDF7] leading-relaxed">
                    Mulai fokus dari modal tugas mana saja. FocusBar tetap tampil di seluruh
                    halaman aplikasi, berpindah otomatis ke mode istirahat setelah sesi selesai,
                    dan menyimpan durasi kerja ke database.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(124,92,255,0.42), rgba(70,48,190,0.42))',
                    }}
                    className="rounded-2xl border border-[#F6C945]/40 text-white p-4 flex items-center justify-between gap-4 shadow-lg"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#F6C945]">Sedang Fokus</p>
                      <p className="text-sm font-semibold truncate">Implementasi API Proyek</p>
                    </div>
                    <span className="text-xl font-extrabold tabular-nums text-[#F6C945] shrink-0">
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
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(40,28,140,0.72), rgba(22,14,88,0.85))',
                  }}
                  className="rounded-3xl border border-white/18 p-6 sm:p-8 space-y-4 shadow-[0_16px_40px_rgba(5,2,30,0.35)]"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#A78BFA]">
                    <Kanban className="h-4 w-4" aria-hidden="true" />
                    <span>Kanban dan Subtugas</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Seret kartu antar kolom tanpa jeda.
                  </h3>
                  <p className="text-sm sm:text-base text-[#D2CDF7] leading-relaxed">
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
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(40,28,140,0.72), rgba(22,14,88,0.85))',
                  }}
                  className="rounded-3xl border border-white/18 p-6 sm:p-8 space-y-4 shadow-[0_16px_40px_rgba(5,2,30,0.35)]"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6EE7B7]">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    <span>Statistik dan Streak</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Ketahui ke mana waktumu terpakai tiap minggu.
                  </h3>
                  <p className="text-sm sm:text-base text-[#D2CDF7] leading-relaxed">
                    Dashboard menampilkan tugas deadline hari ini, daftar tugas yang sedang
                    dikerjakan, grafik fokus 7 hari terakhir, pembagian waktu per proyek, dan
                    streak harian.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          <FaqSection />

          {/* Penutup CTA menyambung mulus ke warna dasar langit malam */}
          <section
            style={{
              background:
                'radial-gradient(560px 300px at 50% 50%, rgba(124,92,255,0.24), transparent 70%), linear-gradient(180deg, #120A44 0%, #0C0733 100%)',
            }}
            className="py-16 sm:py-20 text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Satu papan untuk semua proyekmu.
              </h2>
              <p className="text-base sm:text-lg text-[#D2CDF7] max-w-xl mx-auto">
                Buat akun dengan email, siapkan proyek pertamamu, dan mulai sesi fokus 25 menit
                hari ini.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                  <Link
                    to="/register"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#F6C945] hover:bg-[#FFD65C] text-[#1A1250] font-bold px-7 py-3.5 text-base shadow-[0_5px_0_#C99A14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    Buat Akun Gratis
                  </Link>
                </motion.div>
                <Link
                  to="/login"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-white/28 bg-white/6 hover:bg-white/12 text-white font-bold px-7 py-3.5 text-base shadow-[0_5px_0_rgba(8,4,40,0.6)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                >
                  Masuk ke Akun
                </Link>
              </div>
            </motion.div>
          </section>
        </main>

        <footer className="border-t border-white/8 bg-[#0C0733] py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D2CDF7]/80">
            <p className="font-semibold text-white">
              FocusBoard. Kanban, Timer Fokus, dan Statistik Produktivitas.
            </p>
            <div className="flex items-center gap-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className="hover:text-[#F6C945] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link to="/login" className="hover:text-[#F6C945] transition-colors">
                Masuk
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
