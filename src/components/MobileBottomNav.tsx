import { NavLink } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { LayoutGrid, Layers, PieChart, ArrowLeftRight, WalletMinimal } from 'lucide-react'
import { motion } from 'framer-motion'

interface NavItemDef {
  icon: LucideIcon
  label: string
  path: string
}

const navItems: NavItemDef[] = [
  { icon: LayoutGrid, label: 'Overview', path: '/dashboard' },
  { icon: Layers, label: 'Invest', path: '/assets' },
  { icon: PieChart, label: 'Portfolio', path: '/portfolio' },
  { icon: ArrowLeftRight, label: 'Activity', path: '/transactions' },
  { icon: WalletMinimal, label: 'Wallet', path: '/wallet' },
]

function MobileNavLink({ icon: Icon, label, path }: NavItemDef) {
  return (
    <NavLink
      to={path}
      aria-label={label}
      className="relative flex flex-1 flex-col items-center justify-center gap-1 py-2"
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
              isActive ? 'bg-vestra-accent/15 text-vestra-accent' : 'text-vestra-cream/50'
            }`}
          >
            <Icon className="h-6 w-6" strokeWidth={isActive ? 2.25 : 2} />
          </span>
          <span
            className={`text-[11px] font-medium leading-none transition-colors duration-300 ${
              isActive ? 'text-vestra-accent' : 'text-vestra-cream/50'
            }`}
          >
            {label}
          </span>
          {isActive && (
            <motion.span
              layoutId="mobile-active-nav"
              className="absolute -top-px h-0.5 w-6 rounded-full bg-vestra-accent"
              initial={false}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  )
}

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center border-t border-white/10 bg-vestra-sidebar px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
      {navItems.map((item) => (
        <MobileNavLink key={item.path} {...item} />
      ))}
    </nav>
  )
}
