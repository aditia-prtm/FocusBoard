import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import Sidebar from './Sidebar.jsx'
import MobileBottomNav from './MobileBottomNav.jsx'
import FocusBar from '../focus/FocusBar.jsx'
import Button from '../ui/Button.jsx'

export default function AppLayout() {
  const { signOut } = useAuth()
  const { isRunning } = useFocusTimer()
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex bg-[#0f072e] text-white">
        <Sidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between gap-3 border-b border-indigo-400/15 bg-[#14093d]/95 backdrop-blur-md">
            <Link
              to="/"
              aria-label="FocusBoard Dashboard"
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg py-1"
            >
              <img
                src="/logo-horizontal-dark.png"
                alt="FocusBoard"
                width={147}
                height={28}
                className="h-7 w-auto object-contain"
              />
            </Link>

            <Button
              variant="ghost"
              size="sm"
              loading={loggingOut}
              onClick={handleSignOut}
              aria-label="Keluar dari akun"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Keluar</span>
            </Button>
          </header>

          <FocusBar />

          <main
            className={`flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:pb-6 ${
              isRunning ? 'pb-36' : 'pb-24'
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
