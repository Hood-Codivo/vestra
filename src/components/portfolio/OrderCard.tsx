import { motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, ImageOff } from 'lucide-react'
import { useState } from 'react'
import type { GetEquityOrder } from '../../lib/api/orders'
import { formatDate, formatMoney, formatTenor, tokenYield } from '../opportunities/tokenFormat'
import { getOrderStatusStyle, orderTypeStyles, orderValue } from './orderFormat'

interface OrderCardProps {
  order: GetEquityOrder
  index: number
  onViewAsset: () => void
  onSell?: () => void
}

export function OrderCard({ order, index, onViewAsset, onSell }: OrderCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const token = order.token
  const isBuy = order.type === 'Buy'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:flex-row"
    >
      <div className="relative h-36 w-full shrink-0 bg-slate-100 md:h-auto md:w-40">
        {token?.image && !imageFailed ? (
          <img
            src={token.image}
            alt={token.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-300">
            <ImageOff className="h-8 w-8" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="line-clamp-1 text-lg font-semibold text-vestra-textDark">
              {token?.name ?? 'Unknown asset'}
            </h3>
            <p className="mt-1 text-sm text-vestra-textDarkMuted">
              {token?.investment_type} · Ordered {formatDate(order.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${orderTypeStyles[order.type] ?? 'bg-slate-100 text-vestra-textDarkMuted'}`}
            >
              {isBuy ? <ArrowDownLeft className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />}
              {order.type}
            </span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getOrderStatusStyle(order.status)}`}>
              {order.status}
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Order Value</p>
            <p className="mt-1 font-newsreader text-xl text-vestra-textDark">
              {formatMoney(orderValue(order), order.currency)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Units</p>
            <p className="mt-1 font-medium text-vestra-textDark">{order.amount.toLocaleString('en-US')}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Yield</p>
            <p className="mt-1 font-medium text-vestra-textDark">{token ? `${tokenYield(token)}%` : '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Maturity</p>
            <p className="mt-1 font-medium text-vestra-textDark">
              {token ? formatDate(token.maturity) : '—'}
              {token && <span className="block text-xs text-vestra-textDarkMuted">{formatTenor(token.tenor)}</span>}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onViewAsset}
            className="self-start rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
          >
            View Asset
          </button>
          {isBuy && onSell && (
            <button
              type="button"
              onClick={onSell}
              className="self-start rounded-lg border border-orange-200 px-4 py-2 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
            >
              Sell
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
