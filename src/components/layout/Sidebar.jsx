import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Settings,
  X,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext.jsx'
import Button from '../ui/Button.jsx'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Proyek', icon: FolderKanban },
  { to: '/stats', label: 'Statistik', icon: BarChart3 },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
]

export default function Sidebar({ isOpen, onClose }) {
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

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#14093d] border-r border-indigo-400/15 w-60">
      <div className="flex items-center justify-between h-16 px-4 border-b border-indigo-400/15">
        <NavLink
          to="/"
          onClick={onClose}
          className="flex items-center gap-2.5 font-bold text-base text-white"
        >
          <span className="h-8 w-8 rounded-xl bg-[#f5c542] text-[#140a42] flex items-center justify-center">
            <CheckSquare className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>FocusBoard</span>
        </NavLink>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu"
          className="lg:hidden rounded-lg p-1.5 text-indigo-200 hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Menu utama">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  isActive
                    ? 'bg-[#241468] text-[#f5c542] border border-indigo-300/20'
                    : 'text-indigo-200/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-indigo-400/15 p-3 space-y-2">
        <p
          className="px-2 text-xs text-indigo-200/75 truncate"
          title={user?.email}
        >
          {user?.email}
        </p>
        <Button
          variant="ghost"
          size="sm"
          loading={loggingOut}
          onClick={handleSignOut}
          className="w-full justify-start"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Keluar
        </Button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#08041c]/70 backdrop-blur-xs"
            onClick={onClose}
          />
          <aside className="relative z-10 h-full">{sidebarContent}</aside>
        </div>
      )}
    </>
  )
}
