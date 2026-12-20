import { Link, Outlet } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import { useProfile } from '../../hooks/useProfile.js'
import Sidebar from './Sidebar.jsx'
import MobileBottomNav from './MobileBottomNav.jsx'
import FocusBar from '../focus/FocusBar.jsx'

export default function AppLayout() {
  const { user } = useAuth()
  const { data: profile } = useProfile()
  const { isRunning } = useFocusTimer()

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'
  const avatarInitial = displayName.charAt(0).toUpperCase()
  const avatarColor = profile?.avatar_color || '#6c5ce7'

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

            <Link
              to="/profile"
              aria-label={`Akun ${displayName}`}
              className="w-11 h-11 rounded-full grid place-items-center font-extrabold text-base text-white shrink-0 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
              style={{ backgroundColor: avatarColor }}
            >
              {avatarInitial}
            </Link>
          </header>

          <FocusBar />

          <main
            className={`relative z-10 flex-1 w-full max-w-[1080px] mx-auto px-4 pt-2 sm:px-6 lg:px-10 lg:py-9 ${
              isRunning ? 'pb-44 lg:pb-24' : 'pb-28 lg:pb-24'
            }`}
          >
            <Outlet />
          </main>
        </div>

        <MobileBottomNav />
      </div>
    </MotionConfig>
  )
}
