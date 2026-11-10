import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { MobileBottomNav } from './MobileBottomNav'
import { DashboardTopbar } from './dashboard/DashboardTopbar'
import { motion } from 'framer-motion'

interface DashboardLayoutProps {
  children: ReactNode
  title?: ReactNode
  subtitle?: ReactNode
  topbarActions?: ReactNode
  topbarSearch?: ReactNode
  banner?: ReactNode
}

export function DashboardLayout({
  children,
  title,
  subtitle,
  topbarActions,
  topbarSearch,
  banner,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen min-h-dvh bg-vestra-cream text-vestra-textDark flex">
      <Sidebar />
      <main className="dashboard-shell flex-1 md:ml-64 relative min-w-0">
        {banner}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            ease: 'easeOut',
          }}
          className="px-4 py-6 pb-24 sm:px-6 md:p-10 max-w-7xl mx-auto relative z-10 space-y-8"
        >
          <DashboardTopbar title={title} subtitle={subtitle} actions={topbarActions} search={topbarSearch} />
          {children}
        </motion.div>
      </main>
      <MobileBottomNav />
    </div>
  )
}
