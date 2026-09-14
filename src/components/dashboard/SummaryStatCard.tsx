import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { Sparkline } from './Sparkline'

export interface SummaryStatTrend {
  change: string
  trendUp: boolean
  sparkline?: number[]
}

export interface SummaryStat {
  id: string
  label: string
  value: string
  trend?: SummaryStatTrend
}

export function SummaryStatCard({ stat, index }: { stat: SummaryStat; index: number }) {
  const sparkColor = stat.trend?.trendUp ? '#2f8f7a' : '#c8a05a'
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-inter text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
          {stat.label}
        </p>
        {stat.trend?.sparkline && <Sparkline data={stat.trend.sparkline} color={sparkColor} />}
      </div>
      <p className="mt-3 font-newsreader text-2xl md:text-3xl text-vestra-textDark">{stat.value}</p>
      {stat.trend && (
        <p
          className={`mt-1 flex items-center gap-1 font-inter text-sm font-medium ${
            stat.trend.trendUp ? 'text-vestra-teal' : 'text-red-500'
          }`}
        >
          {stat.trend.trendUp ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5" />
          )}
          {stat.trend.change}
        </p>
      )}
    </motion.div>
  )
}
