import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BarChart3, FolderKanban, LayoutDashboard, Settings } from 'lucide-react'

const TAB_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Proyek', icon: FolderKanban },
  { to: '/stats', label: 'Statistik', icon: BarChart3 },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
]

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Navigasi utama mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 border-t border-indigo-400/20 bg-[#14093d]/95 backdrop-blur-md px-2 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="h-full max-w-md mx-auto grid grid-cols-4 items-center gap-1">
        {TAB_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.to} className="h-full flex items-center justify-center">
              <NavLink
                to={item.to}
                end={item.end}
                className="relative flex flex-col items-center justify-center gap-1 w-full h-12 rounded-xl text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="mobile-bottom-nav-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-2 inset-y-0.5 rounded-xl bg-[#241468] border border-indigo-300/20"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-5 w-5 transition-colors ${
                        isActive ? 'text-[#f5c542]' : 'text-indigo-200/75'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`relative z-10 leading-none transition-colors ${
                        isActive ? 'text-[#f5c542] font-semibold' : 'text-indigo-200/75'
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
