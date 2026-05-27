import { motion } from 'framer-motion'
interface StatCardProps {
  label: string
  value: string
  trend?: string
  trendUp?: boolean
}
export function StatCard({ label, value, trend, trendUp }: StatCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -2,
      }}
      className="glass-card rounded-2xl p-5 md:p-6 bg-card-gradient relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase mb-2">
          {label}
        </p>
        <div className="flex items-end justify-between">
          <h3 className="text-2xl md:text-3xl font-bold text-white">
            {value}
          </h3>
          {trend && (
            <span
              className={`text-sm font-medium px-2 py-1 rounded-md ${trendUp ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}
            >
              {trend}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
