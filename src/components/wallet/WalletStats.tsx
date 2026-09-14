import type { GetEquityTransaction } from '../../lib/api/transactions'
import { formatMoneyFull } from '../opportunities/tokenFormat'
import { netThisMonth, totalFunded, totalWithdrawn } from './walletMetrics'

export function WalletStats({ transactions }: { transactions: GetEquityTransaction[] }) {
  const funded = totalFunded(transactions)
  const withdrawn = totalWithdrawn(transactions)
  const net = netThisMonth(transactions)
  const monthLabel = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

  const cards = [
    {
      key: 'funded',
      label: 'Total Funded',
      value: formatMoneyFull(funded, 'NGN'),
      sub: 'All time',
      valueClass: 'text-vestra-teal',
    },
    {
      key: 'withdrawn',
      label: 'Total Withdrawn',
      value: formatMoneyFull(withdrawn, 'NGN'),
      sub: 'All time',
      valueClass: 'text-vestra-textDark',
    },
    {
      key: 'net',
      label: 'Net This Month',
      value: `${net >= 0 ? '+' : '-'}${formatMoneyFull(Math.abs(net), 'NGN')}`,
      sub: monthLabel,
      valueClass: net >= 0 ? 'text-vestra-teal' : 'text-red-500',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div key={card.key} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="font-inter text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
            {card.label}
          </p>
          <p className={`mt-3 font-newsreader text-xl md:text-2xl ${card.valueClass}`}>{card.value}</p>
          <p className="mt-1 font-inter text-sm text-vestra-textDarkMuted">{card.sub}</p>
        </div>
      ))}
    </div>
  )
}
