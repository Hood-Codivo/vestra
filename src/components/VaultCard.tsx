import { motion } from 'framer-motion'
import { ExternalLink, Lock, Unlock, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
interface VaultCardProps {
  id: string
  assetName: string
  amount: string
  yieldRate: string
  status: 'Frozen' | 'Active' | 'Matured'
  progress: number
  daysLeft: number
}
export function VaultCard({
  id,
  assetName,
  amount,
  yieldRate,
  status,
  progress,
  daysLeft,
}: VaultCardProps) {
  const statusConfig = {
    Frozen: {
      icon: Lock,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
      border: 'border-blue-400/20',
    },
    Active: {
      icon: Unlock,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
      border: 'border-green-400/20',
    },
    Matured: {
      icon: CheckCircle2,
      color: 'text-vestra-accent',
      bg: 'bg-vestra-accent/10',
      border: 'border-vestra-accent/20',
    },
  }
  const StatusIcon = statusConfig[status].icon
  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.01,
      }}
      className="glass-card rounded-2xl p-5 md:p-6 bg-vestra-surface relative group transition-all duration-300 hover:shadow-glow"
    >
      <Link
        to={`/portfolio/${id}`}
        className="absolute top-5 right-5 md:top-6 md:right-6 text-vestra-textMuted hover:text-white transition-colors"
      >
        <ExternalLink className="w-5 h-5" />
      </Link>

      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase mb-1">
          Active Investment
        </p>
        <h4 className="text-lg font-medium text-white">{assetName}</h4>
      </div>

      <div className="bg-black/40 rounded-xl p-4 md:p-5 mb-6 border border-white/5">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
          <div>
            <p className="text-sm text-vestra-textMuted mb-1">Principal</p>
            <p className="text-xl md:text-2xl font-bold text-white">
              {amount}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-vestra-textMuted mb-1">Status</p>
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig[status].bg} ${statusConfig[status].color} ${statusConfig[status].border}`}
            >
              <StatusIcon className="w-3 h-3" />
              {status}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-vestra-textMuted">Progress</span>
            <span className="text-white font-medium">{daysLeft} days left</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
              className="h-full bg-gradient-to-r from-vestra-accent to-blue-400 rounded-full"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs text-vestra-textMuted mb-0.5">Expected Yield</p>
          <p className="text-sm font-medium text-green-400">+{yieldRate}</p>
        </div>
        <Link
          to={`/portfolio/${id}`}
          className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors border border-white/10"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  )
}
