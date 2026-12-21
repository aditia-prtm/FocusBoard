import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { LogOut, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import { useProfile } from '../../hooks/useProfile.js'
import Sidebar from './Sidebar.jsx'
import MobileBottomNav from './MobileBottomNav.jsx'
import FocusBar from '../focus/FocusBar.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'

export default function AppLayout() {
  const { user, signOut } = useAuth()
  const { data: profile } = useProfile()
  const { isRunning } = useFocusTimer()
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const menuContainerRef = useRef(null)

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'
  const avatarInitial = displayName.charAt(0).toUpperCase()
  const avatarColor = profile?.avatar_color || '#6c5ce7'

  useEffect(() => {
    if (!menuOpen) return undefined

    function handlePointerDown(event) {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  async function handleSignOut() {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      await signOut()
      setConfirmLogoutOpen(false)
      setMenuOpen(false)
      toast.success('Berhasil keluar.')
    } catch {
      toast.error('Gagal keluar. Silakan coba lagi.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex bg-[#0d0824] text-white">
        <Sidebar />

        <div
          style={{
            background:
              'radial-gradient(900px 420px at 75% -10%, rgba(60, 40, 200, 0.35), transparent)',
          }}
          className="relative flex-1 flex flex-col min-w-0 overflow-x-clip"
        >
          {/* Ombak halus di dasar area konten desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 w-full h-36"
          >
            <path
              d="M0 70C250 20 450 20 700 55S1050 90 1200 40V120H0z"
              fill="#2b1d8f"
              opacity="0.4"
            />
          </svg>

          <header className="lg:hidden sticky top-0 z-30 h-16 px-4 flex items-center justify-between gap-3 bg-[#0d0824]/90 backdrop-blur-md">
            <Link
              to="/"
              aria-label="FocusBoard Dashboard"
              className="flex items-center rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
            >
              <img
                src="/logo-horizontal-dark.png"
                alt="FocusBoard"
                width={158}
                height={30}
                className="h-7 w-auto object-contain"
              />
            </Link>

            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={`Menu akun ${displayName}`}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="w-11 h-11 rounded-full grid place-items-center font-extrabold text-base text-white shrink-0 transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
                style={{ backgroundColor: avatarColor }}
              >
                {avatarInitial}
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Menu akun"
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 mt-2 w-52 rounded-2xl border border-[#3b2cb0] bg-[#1a1150] p-1.5 shadow-2xl z-50"
                  >
                    <div className="px-3 py-2 border-b border-[#2f2380] mb-1">
                      <p className="text-sm font-bold text-white truncate">{displayName}</p>
                      <p className="text-xs text-[#b4acf0] truncate">{user?.email}</p>
                    </div>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false)
                        navigate('/profile')
                      }}
                      className="w-full flex items-center gap-2.5 px-3 h-11 rounded-xl text-sm font-semibold text-white hover:bg-[#221783] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
                    >
                      <User className="h-4 w-4 text-[#f5c542]" aria-hidden="true" />
                      <span>Profil</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      disabled={loggingOut}
                      onClick={() => {
                        setMenuOpen(false)
                        setConfirmLogoutOpen(true)
                      }}
                      className="w-full flex items-center gap-2.5 px-3 h-11 rounded-xl text-sm font-semibold text-[#ff8fab] hover:bg-[#2b1040] transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>Keluar</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </header>

          <FocusBar />

          <main
            className={`relative z-10 flex-1 w-full max-w-[1080px] mx-auto px-4 pt-5 sm:px-6 sm:pt-7 lg:px-10 lg:py-9 ${
              isRunning ? 'pb-44 lg:pb-24' : 'pb-28 lg:pb-24'
            }`}
          >
            <Outlet />
          </main>
        </div>

        <MobileBottomNav />

        <ConfirmDialog
          isOpen={confirmLogoutOpen}
          onClose={() => setConfirmLogoutOpen(false)}
          onConfirm={handleSignOut}
          title="Keluar dari Akun"
          description="Yakin ingin keluar dari akun FocusBoard?"
          confirmLabel="Keluar"
          loading={loggingOut}
        />
      </div>
    </MotionConfig>
  )
}
