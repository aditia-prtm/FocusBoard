import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Square,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import { useProjects } from '../../hooks/useProjects.js'
import { useProfile } from '../../hooks/useProfile.js'
import { formatMMSS } from '../../utils/dates.js'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Proyek', icon: FolderKanban },
  { to: '/stats', label: 'Statistik', icon: BarChart3 },
]

export default function Sidebar() {
  const { user, signOut } = useAuth()
  const { data: profile } = useProfile()
  const { data: projects = [] } = useProjects(false)
  const { timer, remainingSec, isRunning, stopTimer } = useFocusTimer()
  const [collapsed, setCollapsed] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'
  const avatarInitial = displayName.charAt(0).toUpperCase()
  const avatarColor = profile?.avatar_color || '#6c5ce7'

  const progressPercent =
    isRunning && timer.durationSec > 0
      ? Math.min(100, Math.max(0, ((timer.durationSec - remainingSec) / timer.durationSec) * 100))
      : 0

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
    <aside className="hidden lg:block shrink-0">
      <div
        className={`flex h-screen sticky top-0 flex-col bg-[#120a35] border-r border-[#2a1f6e] py-5 px-4 gap-5 transition-[width] duration-200 ${
          collapsed ? 'w-20 items-center' : 'w-[272px]'
        }`}
      >
        {/* Header Logo + Tombol Collapse */}
        <div className="flex items-center justify-between gap-2 w-full px-1">
          {!collapsed && (
            <NavLink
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
            </NavLink>
          )}

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
            aria-expanded={!collapsed}
            className="w-10 h-10 rounded-xl border border-[#2f2380] bg-transparent text-[#c9c2f5] hover:bg-[#221783] hover:text-white grid place-items-center shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Menu Utama */}
        <nav className="flex flex-col gap-1.5 w-full" aria-label="Menu utama">
          {!collapsed && (
            <div className="text-[11px] font-bold tracking-[1.2px] text-[#b4acf0] px-3 pb-1 uppercase">
              Menu
            </div>
          )}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 h-11 rounded-xl font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] ${
                    collapsed ? 'justify-center px-0 w-11 mx-auto' : 'px-3'
                  } ${
                    isActive
                      ? 'bg-[#f5c542] text-[#1a1040] font-bold shadow-[0_3px_0_#c99a1c]'
                      : 'text-[#c9c2f5] hover:bg-[#221783] hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>

        {/* Daftar Proyek Aktif */}
        {!collapsed && (
          <nav className="flex-1 min-h-0 flex flex-col gap-1 overflow-y-auto pr-1" aria-label="Proyek aktif">
            <div className="flex items-center justify-between pl-3 pr-1 pb-1">
              <span className="text-[11px] font-bold tracking-[1.2px] text-[#b4acf0] uppercase">
                Proyek Aktif
              </span>
              <NavLink
                to="/projects"
                aria-label="Kelola atau buat proyek baru"
                className="w-8 h-8 rounded-[10px] bg-[#221783] text-[#f5c542] hover:bg-[#2d1fa8] grid place-items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </NavLink>
            </div>

            {projects.length === 0 ? (
              <p className="px-3 py-1.5 text-xs text-[#8a7fe0]">Belum ada proyek aktif</p>
            ) : (
              projects.slice(0, 6).map((project) => (
                <NavLink
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 h-10 px-3 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] ${
                      isActive
                        ? 'bg-[#221783] text-white'
                        : 'text-[#c9c2f5] hover:bg-[#221783] hover:text-white'
                    }`
                  }
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: project.color || '#8b7cff' }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{project.name}</span>
                </NavLink>
              ))
            )}
          </nav>
        )}

        {collapsed && <div className="flex-1" />}

        {/* Kartu Timer Aktif di Sidebar */}
        {isRunning && !collapsed && (
          <div className="rounded-[18px] bg-[#1f1470] border border-[#3b2cb0] p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-[1.2px] text-[#3fe0c5] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#3fe0c5]" />
              <span>{timer.mode === 'break' ? 'Istirahat' : 'Sedang Fokus'}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[28px] leading-none font-extrabold tracking-tight tabular-nums text-white">
                  {formatMMSS(remainingSec)}
                </div>
                <div className="text-xs text-[#c9c2f5] truncate mt-1">{timer.taskTitle}</div>
              </div>
              <button
                type="button"
                onClick={stopTimer}
                aria-label="Hentikan timer"
                className="w-11 h-11 rounded-full bg-[#f5c542] hover:bg-[#ffd45f] text-[#1a1040] grid place-items-center shrink-0 shadow-[0_3px_0_#c99a1c] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              </button>
            </div>
            <div className="h-1.5 rounded-full bg-[#2f2380] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#3fe0c5] transition-[width] duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Pengaturan + Profil User + Keluar */}
        <div className="flex flex-col gap-3 w-full">
          <NavLink
            to="/settings"
            title={collapsed ? 'Pengaturan' : undefined}
            aria-label={collapsed ? 'Pengaturan' : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 h-11 rounded-xl font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] ${
                collapsed ? 'justify-center px-0 w-11 mx-auto' : 'px-3'
              } ${
                isActive
                  ? 'bg-[#f5c542] text-[#1a1040] font-bold shadow-[0_3px_0_#c99a1c]'
                  : 'text-[#c9c2f5] hover:bg-[#221783] hover:text-white'
              }`
            }
          >
            <Settings className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>Pengaturan</span>}
          </NavLink>

          <div
            className={`flex items-center gap-2.5 pt-3 border-t border-[#2a1f6e] ${
              collapsed ? 'flex-col' : ''
            }`}
          >
            <NavLink
              to="/profile"
              title="Buka halaman profil"
              aria-label={`Profil ${displayName}`}
              className={({ isActive }) =>
                `flex items-center gap-2.5 min-w-0 flex-1 rounded-xl p-1 -m-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] ${
                  isActive ? 'bg-[#221783]' : 'hover:bg-[#221783]/60'
                }`
              }
            >
              <span
                className="w-10 h-10 rounded-full grid place-items-center font-extrabold text-white shrink-0"
                style={{ backgroundColor: avatarColor }}
              >
                {avatarInitial}
              </span>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm text-white truncate">{displayName}</div>
                  <div className="text-xs text-[#b4acf0] truncate">{user?.email}</div>
                </div>
              )}
            </NavLink>

            <button
              type="button"
              disabled={loggingOut}
              onClick={handleSignOut}
              aria-label="Keluar dari akun"
              title="Keluar"
              className="w-10 h-10 rounded-xl text-[#c9c2f5] hover:bg-[#221783] hover:text-white grid place-items-center shrink-0 cursor-pointer disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
