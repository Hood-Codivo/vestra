import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Wallet,
  Briefcase,
  ArrowLeftRight,
  Settings,
  LogOut,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Logo } from './Logo'
const navItems = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    path: '/dashboard',
  },
  {
    icon: Wallet,
    label: 'Assets',
    path: '/assets',
  },
  {
    icon: Briefcase,
    label: 'Portfolio',
    path: '/portfolio',
  },
  {
    icon: ArrowLeftRight,
    label: 'Transactions',
    path: '/transactions',
  },
  {
    icon: Settings,
    label: 'Settings',
    path: '/settings',
  },
]
export function Sidebar() {
  const navigate = useNavigate()
  return (
    <div className="w-16 md:w-64 h-screen border-r border-slate-200 bg-white/90 backdrop-blur-xl flex flex-col fixed left-0 top-0 z-40 text-vestra-textDark shadow-sm">
      <div className="px-3 py-5 md:p-8 flex items-center justify-center md:justify-start gap-3">
        <Logo size={30} inverted={false} />
        <span className="hidden md:inline text-xl font-bold tracking-widest">
          VESTRA
        </span>
      </div>

      <nav className="flex-1 px-2 md:px-4 py-4 md:py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.label}
            aria-label={item.label}
            className={({ isActive }) =>
              `flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3 rounded-xl transition-all duration-300 relative ${isActive ? 'bg-vestra-accent/10 text-vestra-accent shadow-sm ring-1 ring-vestra-accent/20' : 'text-vestra-textDarkMuted hover:bg-slate-100 hover:text-vestra-textDark'}`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon
                  className="w-5 h-5"
                />
                <span className="hidden md:inline font-medium">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute left-0 w-1 h-8 bg-vestra-accent rounded-r-full"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30,
                    }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-2 md:p-4 border-t border-slate-200">
        <button
          onClick={() => navigate('/login')}
          title="Logout"
          aria-label="Logout"
          className="flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3 w-full rounded-xl text-vestra-textDarkMuted hover:bg-slate-100 hover:text-vestra-textDark transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="hidden md:inline font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}
