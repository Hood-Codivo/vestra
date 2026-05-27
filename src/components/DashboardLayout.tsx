import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { motion } from 'framer-motion'
export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-vestra-bg text-vestra-text flex">
      <Sidebar />
      <main className="flex-1 ml-16 md:ml-64 relative min-w-0">
        <div className="absolute inset-0 bg-glow-purple opacity-40 pointer-events-none" />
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
          className="px-4 py-6 sm:px-6 md:p-10 max-w-7xl mx-auto relative z-10"
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}
