import { motion } from 'framer-motion'
import { Bell, Trash2, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { opportunityBadgeStyles } from '../../data/opportunities'
import type { WatchlistItem, WatchlistStatus } from '../../data/watchlist'

const statusStyles: Record<WatchlistStatus, string> = {
  Open: 'bg-vestra-teal/10 text-vestra-teal',
  'Closing Soon': 'bg-orange-50 text-orange-600',
  Closed: 'bg-slate-100 text-vestra-textDarkMuted',
}

interface WatchlistCardProps {
  item: WatchlistItem
  index: number
  onSetAlert: () => void
  onRemove: () => void
}

export function WatchlistCard({ item, index, onSetAlert, onRemove }: WatchlistCardProps) {
  const isAlmostFull = item.subscriptionPercent >= 100
  const isClosed = item.status === 'Closed'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${opportunityBadgeStyles[item.badge]}`}
          >
            {item.badge}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[item.status]}`}
          >
            {item.status}
          </span>
        </div>
        <div className="text-right">
          <p className="font-newsreader text-2xl text-vestra-textDark">{item.annualYield}%</p>
          <p
            className={`flex items-center justify-end gap-1 text-xs font-medium ${
              item.yieldChangePp > 0 ? 'text-vestra-teal' : 'text-vestra-textDarkMuted'
            }`}
          >
            {item.yieldChangePp > 0 && <TrendingUp className="h-3 w-3" />}
            {item.yieldChangePp.toFixed(2)}pp
          </p>
        </div>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-vestra-textDark">{item.name}</h3>
      <p className="mt-1 text-sm text-vestra-textDarkMuted">{item.description}</p>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Duration</p>
          <p className="mt-1 font-medium text-vestra-textDark">{item.duration}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Min. Invest</p>
          <p className="mt-1 font-medium text-vestra-textDark">{item.minInvest}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Risk Level</p>
          <p className="mt-1 font-medium text-vestra-textDark">{item.riskLevel}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-xs text-vestra-textDarkMuted">
          <span>Subscription</span>
          <span className={isAlmostFull ? 'font-medium text-red-500' : ''}>
            {item.subscriptionPercent}%{item.subscriptionNote ? ` · ${item.subscriptionNote}` : ''}
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(item.subscriptionPercent, 100)}%` }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`h-full rounded-full bg-gradient-to-r ${
              isAlmostFull ? 'from-red-500 to-orange-400' : 'from-vestra-sidebar to-vestra-accent'
            }`}
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-vestra-textDarkMuted">
          <span>Added {item.addedOn}</span>
          <span>Closes {item.closesOn}</span>
        </div>
      </div>

      {item.alertRate && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-vestra-accent/30 bg-vestra-accent/5 px-4 py-3 text-sm text-vestra-textDark">
          <Bell className="h-4 w-4 shrink-0 text-vestra-accent" />
          Alert set at <span className="font-semibold">{item.alertRate}% p.a.</span>
        </div>
      )}

      <div className="mt-5 space-y-2">
        {isClosed ? (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-lg bg-slate-100 py-2.5 text-sm font-medium text-vestra-textDarkMuted"
          >
            Subscription Closed
          </button>
        ) : (
          <Link
            to={`/invest/${item.detailsId}`}
            className="block w-full rounded-lg bg-vestra-sidebar py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
          >
            Invest Now
          </Link>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onSetAlert}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border py-2.5 text-sm font-medium transition-colors ${
              item.alertRate
                ? 'border-vestra-accent/40 text-vestra-accent hover:bg-vestra-accent/5'
                : 'border-slate-200 text-vestra-textDark hover:bg-slate-50'
            }`}
          >
            <Bell className="h-4 w-4" />
            {item.alertRate ? 'Edit Alert' : 'Set Alert'}
          </button>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove from watchlist"
            className="flex w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-vestra-textDarkMuted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
