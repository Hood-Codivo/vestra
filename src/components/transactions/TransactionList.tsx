import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp, ArrowLeftRight, ChevronDown } from 'lucide-react'
import type { GetEquityTransaction } from '../../lib/api/transactions'
import {
  formatTransactionAmount,
  transactionDirection,
  transactionLabel,
  transactionTitle,
  transactionVolume,
} from './transactionFormat'

const directionStyles = {
  credit: { icon: ArrowDown, iconBg: 'bg-vestra-teal/10', iconColor: 'text-vestra-teal', amountColor: 'text-vestra-teal', sign: '+' },
  debit: { icon: ArrowUp, iconBg: 'bg-red-50', iconColor: 'text-red-500', amountColor: 'text-red-500', sign: '-' },
  neutral: { icon: ArrowLeftRight, iconBg: 'bg-slate-100', iconColor: 'text-vestra-ink', amountColor: 'text-vestra-ink', sign: '' },
} as const

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function statusStyle(status: string) {
  const normalized = status.toLowerCase()
  if (normalized.includes('fail') || normalized.includes('cancel') || normalized.includes('reject')) {
    return { badge: 'bg-red-50 text-red-600', dot: 'bg-red-500' }
  }
  if (normalized.includes('pending')) return { badge: 'bg-orange-50 text-orange-600', dot: 'bg-orange-500' }
  return { badge: 'bg-vestra-teal/10 text-vestra-teal', dot: 'bg-vestra-teal' }
}

export function TransactionList({ transactions }: { transactions: GetEquityTransaction[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center font-inter">
        <p className="text-vestra-textDarkMuted">
          No transactions match your filters. Try adjusting your search.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white font-inter">
      <div className="hidden grid-cols-[1fr_auto_auto] gap-6 border-b border-slate-100 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted md:grid">
        <span>Description</span>
        <span className="text-right">Amount</span>
        <span className="w-28 text-right">Status</span>
      </div>

      <div className="divide-y divide-slate-100">
        {transactions.map((tx) => {
          const direction = transactionDirection(tx.type)
          const style = directionStyles[direction]
          const Icon = style.icon
          const isExpanded = expandedId === tx._id
          const volume = transactionVolume(tx)
          const status = statusStyle(tx.status)

          return (
            <div key={tx._id}>
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : tx._id)}
                className="flex w-full flex-col gap-2 px-4 py-4 text-left transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:px-6"
              >
                <div className="flex min-w-0 items-center gap-3 md:gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.iconBg} ${style.iconColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-medium leading-[20.25px] text-vestra-ink">
                      {transactionTitle(tx)}
                    </p>
                    <p className="truncate text-xs text-vestra-textDarkMuted md:text-sm">
                      {transactionLabel(tx.type)} · {formatDate(tx.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pl-[52px] sm:justify-end sm:pl-0">
                  <div className="text-right">
                    <p className={`font-newsreader text-sm font-medium md:text-base ${style.amountColor}`}>
                      {style.sign}
                      {formatTransactionAmount(tx.amount, tx.currency)}
                    </p>
                    {volume !== undefined && (
                      <p className="text-xs text-vestra-textDarkMuted">
                        {volume.toLocaleString('en-US', { maximumFractionDigits: 2 })} unit{volume === 1 ? '' : 's'}
                      </p>
                    )}
                    <p className="mt-0.5 hidden truncate text-xs text-vestra-textDarkMuted md:block">
                      #{tx.reference.slice(-10)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 md:w-28 md:justify-end">
                    <span
                      className={`hidden rounded-full px-2.5 py-1 text-xs font-medium md:inline ${status.badge}`}
                    >
                      {tx.status}
                    </span>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full md:hidden ${status.dot}`}
                      title={tx.status}
                    />
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-vestra-textDarkMuted transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                </div>
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-4 bg-slate-50 px-4 py-4 text-sm sm:grid-cols-3 md:px-6">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                        Reference
                      </p>
                      <p className="mt-1 truncate font-medium text-vestra-textDark">{tx.reference}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                        Type
                      </p>
                      <p className="mt-1 font-medium text-vestra-textDark">{transactionLabel(tx.type)}</p>
                    </div>
                    {tx.remarks && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                          Remarks
                        </p>
                        <p className="mt-1 font-medium text-vestra-textDark">{tx.remarks}</p>
                      </div>
                    )}
                    {tx.provider && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                          Provider
                        </p>
                        <p className="mt-1 font-medium capitalize text-vestra-textDark">
                          {tx.provider.toLowerCase()}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
