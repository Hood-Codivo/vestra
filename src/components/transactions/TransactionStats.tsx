import type { GetEquityTransaction } from '../../lib/api/transactions'
import { formatMoney } from '../opportunities/tokenFormat'

function sumAmount(transactions: GetEquityTransaction[], type: string) {
  return transactions.filter((tx) => tx.type === type).reduce((sum, tx) => sum + tx.amount, 0)
}

function countType(transactions: GetEquityTransaction[], type: string) {
  return transactions.filter((tx) => tx.type === type).length
}

export function TransactionStats({ transactions }: { transactions: GetEquityTransaction[] }) {
  const currency = transactions.find((tx) => tx.type === 'DEPOSIT' || tx.type === 'INVESTMENT')?.currency ?? 'NGN'

  const totalDeposited = sumAmount(transactions, 'DEPOSIT')
  const depositCount = countType(transactions, 'DEPOSIT')

  const totalInvested = sumAmount(transactions, 'INVESTMENT')
  const investedCount = countType(transactions, 'INVESTMENT')

  const buyCount = countType(transactions, 'PURCHASE')
  const sellCount = countType(transactions, 'SALE')

  const cards = [
    {
      key: 'totalDeposited',
      label: 'Total Deposited',
      value: formatMoney(totalDeposited, currency),
      sub: `${depositCount} deposit${depositCount === 1 ? '' : 's'}`,
      valueClass: 'text-vestra-textDark',
    },
    {
      key: 'totalInvested',
      label: 'Fund & Invest Total',
      value: formatMoney(totalInvested, currency),
      sub: `${investedCount} investment${investedCount === 1 ? '' : 's'}`,
      valueClass: 'text-vestra-teal',
    },
    {
      key: 'buyOrders',
      label: 'Buy Orders',
      value: buyCount.toLocaleString('en-US'),
      sub: 'Token purchases',
      valueClass: 'text-vestra-textDark',
    },
    {
      key: 'sellOrders',
      label: 'Sell Orders',
      value: sellCount.toLocaleString('en-US'),
      sub: 'Token sales',
      valueClass: 'text-vestra-textDark',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.key} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="font-inter text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
            {card.label}
          </p>
          <p className={`mt-3 font-newsreader text-2xl md:text-3xl ${card.valueClass}`}>
            {card.value}
          </p>
          <p className="font-inter mt-1 text-sm text-vestra-textDarkMuted">{card.sub}</p>
        </div>
      ))}
    </div>
  )
}
