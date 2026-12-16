import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Moon,
  Settings,
  Sun,
  X,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useTheme } from '../../contexts/ThemeContext.jsx'
import Button from '../ui/Button.jsx'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Proyek', icon: FolderKanban },
  { to: '/stats', label: 'Statistik', icon: BarChart3 },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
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
    <div className="flex h-full flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 w-60">
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-slate-800">
        <NavLink
          to="/"
          onClick={onClose}
          className="flex items-center gap-2 font-semibold text-base text-slate-900 dark:text-slate-100"
        >
          <span className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
            <CheckSquare className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>FocusBoard</span>
        </NavLink>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu"
          className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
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
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-slate-200 dark:border-slate-800 p-3 space-y-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          className="w-full justify-start text-slate-600 dark:text-slate-300"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>Mode Terang</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span>Mode Gelap</span>
            </>
          )}
        </Button>

        <p
          className="px-2 text-xs text-slate-500 dark:text-slate-400 truncate"
          title={user?.email}
        >
          {user?.email}
        </p>
        <Button
          variant="ghost"
          size="sm"
          loading={loggingOut}
          onClick={handleSignOut}
          className="w-full justify-start text-slate-600 dark:text-slate-300"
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
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onClose}
          />
          <aside className="relative z-10 h-full">{sidebarContent}</aside>
        </div>
      )}
    </>
  )
}
