import type { GetEquityOrder } from '../../lib/api/orders'
import { formatMoney } from '../opportunities/tokenFormat'
import { orderValue } from './orderFormat'

interface PortfolioSummaryProps {
  orders: GetEquityOrder[]
}

export function PortfolioSummary({ orders }: PortfolioSummaryProps) {
  const netInvested = orders.reduce((sum, order) => {
    const value = orderValue(order)
    return order.type === 'Buy' ? sum + value : sum - value
  }, 0)

  const activeOrders = orders.filter((o) => o.status.toLowerCase().includes('active')).length
  const uniqueAssets = new Set(orders.map((o) => o.token?._id).filter(Boolean)).size
  const currency = orders[0]?.currency ?? 'NGN'

  const stats = [
    { label: 'Net Invested', value: formatMoney(netInvested, currency) },
    { label: 'Active Orders', value: activeOrders.toLocaleString('en-US') },
    { label: 'Total Orders', value: orders.length.toLocaleString('en-US') },
    { label: 'Assets Held', value: uniqueAssets.toLocaleString('en-US') },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
            {stat.label}
          </p>
          <p className="mt-2 font-newsreader text-2xl text-vestra-textDark">{stat.value}</p>
        </div>
      ))}
    </div>
  )
}
