import type { GetEquityOrder } from '../../lib/api/orders'
import type { GetEquityTransaction } from '../../lib/api/transactions'
import { tokenYield } from '../opportunities/tokenFormat'

export function orderValue(order: GetEquityOrder) {
  return order.price * order.amount
}

export function weightedYield(orders: GetEquityOrder[]) {
  const buys = orders.filter((o) => o.type === 'Buy' && o.token)
  const totalValue = buys.reduce((sum, o) => sum + orderValue(o), 0)
  if (totalValue === 0) return 0
  const weighted = buys.reduce((sum, o) => sum + orderValue(o) * tokenYield(o.token), 0)
  return weighted / totalValue
}

export interface InvestmentPoint {
  date: string
  value: number
}

export function cumulativeInvestedSeries(orders: GetEquityOrder[]): InvestmentPoint[] {
  const sorted = [...orders].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  )
  let running = 0
  return sorted.map((o) => {
    running += o.type === 'Buy' ? orderValue(o) : -orderValue(o)
    return { date: o.createdAt, value: running }
  })
}

// Only a SUCCESS transaction represents real money that moved - a
// pending/failed PURCHASE or SALE attempt never settled, so it must not
// count toward the cumulative invested total shown on the trend chart.
export function cumulativeInvestedSeriesFromTransactions(
  transactions: GetEquityTransaction[],
): InvestmentPoint[] {
  const relevant = transactions.filter(
    (tx) => tx.status === 'SUCCESS' && (tx.type === 'PURCHASE' || tx.type === 'SALE' || tx.type === 'INVESTMENT'),
  )
  const sorted = [...relevant].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  )
  let running = 0
  return sorted.map((tx) => {
    running += tx.type === 'SALE' ? -tx.amount : tx.amount
    return { date: tx.createdAt, value: running }
  })
}

export interface UpcomingMaturity {
  id: string
  title: string
  daysLeft: number
  maturesOn: string
  payout: number
  tokenId: string
  currency: string
}

export interface RecentActivityItem {
  id: string
  title: string
  subtitle: string
  amount: number
  currency: string
  isCredit: boolean
  status: string
  createdAt: string
}

// Merges real Buy/Sell orders (which carry a true price x units currency
// value) with real DEPOSIT transactions (which carry the naira amount
// directly). PURCHASE/SALE rows from /transactions/me are skipped here since
// that endpoint only stores their raw unit count, not a currency value -
// orders already cover the same events with a real valuation.
export function recentActivity(
  orders: GetEquityOrder[],
  transactions: GetEquityTransaction[],
): RecentActivityItem[] {
  const fromOrders: RecentActivityItem[] = orders
    .filter((o) => o.token)
    .map((o) => ({
      id: o._id,
      title: o.token.name,
      subtitle: o.type === 'Buy' ? 'Investment' : 'Sale',
      amount: orderValue(o),
      currency: o.currency,
      isCredit: true,
      status: o.status,
      createdAt: o.createdAt,
    }))

  const fromDeposits: RecentActivityItem[] = transactions
    .filter((tx) => tx.type === 'DEPOSIT')
    .map((tx) => ({
      id: tx._id,
      title: 'Wallet Funding',
      subtitle: 'Deposit',
      amount: tx.amount,
      currency: tx.currency,
      isCredit: true,
      status: tx.status,
      createdAt: tx.createdAt,
    }))

  return [...fromOrders, ...fromDeposits].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

export function upcomingMaturities(orders: GetEquityOrder[]): UpcomingMaturity[] {
  const now = Date.now()
  return orders
    .filter((o) => o.type === 'Buy' && o.token?.maturity)
    .map((o) => {
      const maturityTime = new Date(o.token.maturity).getTime()
      const daysLeft = Math.ceil((maturityTime - now) / (1000 * 60 * 60 * 24))
      const yieldRate = tokenYield(o.token) / 100
      return {
        id: o._id,
        title: o.token.name,
        daysLeft,
        maturesOn: o.token.maturity,
        payout: orderValue(o) * (1 + yieldRate),
        tokenId: o.token._id,
        currency: o.currency,
      }
    })
    .filter((m) => m.daysLeft > 0)
    .sort((a, b) => a.daysLeft - b.daysLeft)
}
