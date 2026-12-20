import { NavLink } from 'react-router-dom'
import { BarChart3, FolderKanban, LayoutDashboard, User } from 'lucide-react'

const TAB_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Proyek', icon: FolderKanban },
  { to: '/stats', label: 'Statistik', icon: BarChart3 },
  { to: '/profile', label: 'Profil', icon: User },
]

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Navigasi utama mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-20 border-t border-[#2a1f6e] bg-[#120a35] px-2 pt-2.5 pb-[max(14px,env(safe-area-inset-bottom))]"
    >
      <ul className="h-full max-w-md mx-auto grid grid-cols-4 items-center">
        {TAB_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.to} className="flex items-center justify-center">
              <NavLink
                to={item.to}
                end={item.end}
                className="flex flex-col items-center gap-1 min-h-12 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] rounded-xl"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`w-14 h-8 rounded-2xl grid place-items-center transition-colors ${
                        isActive
                          ? 'bg-[#f5c542] text-[#1a1040]'
                          : 'text-[#c9c2f5]'
                      }`}
                    >
                      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-xs font-semibold leading-none ${
                        isActive ? 'text-white' : 'text-[#c9c2f5]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
