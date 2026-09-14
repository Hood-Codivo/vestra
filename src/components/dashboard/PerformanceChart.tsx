import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import type { GetEquityOrder } from '../../lib/api/orders'
import { formatMoney, formatMoneyFull } from '../opportunities/tokenFormat'
import { cumulativeInvestedSeries } from './dashboardMetrics'

const CHART_WIDTH = 640
const CHART_HEIGHT = 220

export function PerformanceChart({ orders, walletBalance }: { orders: GetEquityOrder[]; walletBalance: number }) {
  const series = cumulativeInvestedSeries(orders)
  const currency = orders[0]?.currency ?? 'NGN'

  if (series.length < 2) {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <TrendingUp className="h-6 w-6 text-vestra-textDarkMuted" />
        <p className="mt-3 font-inter text-sm text-vestra-textDarkMuted">
          {series.length === 0
            ? 'Make your first investment to see your performance here.'
            : 'Make another investment to see your performance trend.'}
        </p>
      </div>
    )
  }

  // Wallet balance is only known as of right now (no historical snapshots),
  // so it's added as a constant offset to every point: the shape of the
  // line is real (from actual order history), and the latest point matches
  // the real current portfolio value (invested + cash) shown elsewhere.
  const values = series.map((p) => p.value + walletBalance)
  const maxValue = Math.max(...values, 1)
  const minValue = Math.min(0, ...values)
  const spread = maxValue - minValue || 1
  const stepX = CHART_WIDTH / (values.length - 1)
  const points = values.map((value, i) => {
    const x = i * stepX
    const y = CHART_HEIGHT - ((value - minValue) / spread) * CHART_HEIGHT
    return [x, y] as const
  })
  const linePath = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')

  const firstValue = values[0]
  const latestValue = values[values.length - 1]
  const changePercent =
    firstValue !== 0 ? ((latestValue - firstValue) / Math.abs(firstValue)) * 100 : latestValue > 0 ? 100 : 0
  const firstDate = new Date(series[0].date)
  const lastDate = new Date(series[series.length - 1].date)
  const gridLabels = [maxValue, (maxValue + minValue) / 2, minValue].map((v) => formatMoney(v, currency))

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <div>
        <p className="font-inter text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
          Portfolio Performance
        </p>
        <div className="mt-2 flex items-baseline gap-3">
          <p className="font-newsreader text-2xl text-vestra-textDark md:text-3xl">
            {formatMoneyFull(latestValue, currency)}
          </p>
          <span className="font-inter text-sm font-medium text-vestra-teal">
            {changePercent >= 0 ? '+' : ''}
            {changePercent.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <div
          className="flex flex-col justify-between font-inter text-xs text-vestra-textDarkMuted"
          style={{ height: CHART_HEIGHT }}
        >
          {gridLabels.map((label, i) => (
            <span key={i}>{label}</span>
          ))}
        </div>
        <div className="min-w-0 flex-1 overflow-x-auto">
          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            width="100%"
            height={CHART_HEIGHT}
            preserveAspectRatio="none"
            className="block"
          >
            {gridLabels.map((_, i) => {
              const y = (CHART_HEIGHT / (gridLabels.length - 1)) * i
              return (
                <line
                  key={i}
                  x1={0}
                  x2={CHART_WIDTH}
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />
              )
            })}
            <motion.path
              d={linePath}
              fill="none"
              stroke="#101827"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </svg>
          <div className="mt-2 flex justify-between font-inter text-xs text-vestra-textDarkMuted">
            <span>{firstDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            <span>{lastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
