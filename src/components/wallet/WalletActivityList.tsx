import { ArrowDown, ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { GetEquityTransaction } from '../../lib/api/transactions'
import { formatMoneyFull } from '../opportunities/tokenFormat'
import {
  isCreditMovement,
  movementStatusLabel,
  movementSubtitle,
  movementTitle,
  shortReference,
  statusBadgeStyle,
  walletMovements,
} from './walletMetrics'

export function WalletActivityList({ transactions }: { transactions: GetEquityTransaction[] }) {
  const movements = walletMovements(transactions).slice(0, 5)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-newsreader text-xl text-vestra-textDark">Recent Activity</h3>
        <Link
          to="/transactions"
          className="font-inter text-sm font-medium text-vestra-accent hover:text-vestra-accentHover"
        >
          View all
        </Link>
      </div>

      {movements.length === 0 ? (
        <p className="mt-6 py-6 text-center font-inter text-sm text-vestra-textDarkMuted">
          Your wallet funding, withdrawals and investments will show up here.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {movements.map((tx) => {
            const isCredit = isCreditMovement(tx)
            return (
              <li key={tx._id} className="flex items-center justify-between gap-4 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isCredit ? 'bg-vestra-teal/10 text-vestra-teal' : 'bg-slate-100 text-vestra-textDark'
                    }`}
                  >
                    {isCredit ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-inter text-sm font-medium text-vestra-textDark">
                      {movementTitle(tx)}
                    </p>
                    <p className="truncate font-inter text-xs text-vestra-textDarkMuted">
                      {movementSubtitle(tx)}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p
                    className={`font-inter text-sm font-semibold ${
                      isCredit ? 'text-vestra-teal' : 'text-vestra-textDark'
                    }`}
                  >
                    {isCredit ? '+' : '-'}
                    {formatMoneyFull(tx.amount, tx.currency)}
                  </p>
                  <div className="mt-1 flex items-center justify-end gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 font-inter text-[11px] font-medium ${statusBadgeStyle(tx.status)}`}
                    >
                      {movementStatusLabel(tx)}
                    </span>
                    <p className="font-inter text-xs text-vestra-textDarkMuted">{shortReference(tx)}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
