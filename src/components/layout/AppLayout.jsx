import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { CheckSquare, Menu } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import Sidebar from './Sidebar.jsx'
import FocusBar from '../focus/FocusBar.jsx'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex bg-[#0f072e] text-white">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center gap-3 border-b border-indigo-400/15 bg-[#14093d]">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu"
              className="rounded-lg p-1.5 text-indigo-100 hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 font-bold text-base">
              <span className="h-7 w-7 rounded-lg bg-[#f5c542] text-[#140a42] flex items-center justify-center">
                <CheckSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>FocusBoard</span>
            </div>
          </header>

          <FocusBar />

          <main className="flex-1 w-full max-w-6xl mx-auto p-4 pb-20 sm:p-6 lg:pb-6">
            <Outlet />
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}
