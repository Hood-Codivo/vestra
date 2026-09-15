import type { GetEquityOrder } from '../../lib/api/orders'
import type { GetEquityTransaction } from '../../lib/api/transactions'
import { tokenYield } from '../opportunities/tokenFormat'

export function orderValue(order: GetEquityOrder) {
  return order.price * order.amount
}

export function netInvested(orders: GetEquityOrder[]) {
  return orders.reduce((sum, o) => sum + (o.type === 'Buy' ? orderValue(o) : -orderValue(o)), 0)
}

export function weightedYield(orders: GetEquityOrder[]) {
  const buys = orders.filter((o) => o.type === 'Buy' && o.token)
  const totalValue = buys.reduce((sum, o) => sum + orderValue(o), 0)
  if (totalValue === 0) return 0
  const weighted = buys.reduce((sum, o) => sum + orderValue(o) * tokenYield(o.token), 0)
  return weighted / totalValue
}

// Real accrued interest to date: simple interest on each order's real value,
// at the token's real annual yield, for the real number of days elapsed
// since purchase (capped at the token's real maturity date). Not an
// invented figure - it's zero until there's an actual Buy order to accrue on.
export function accruedReturns(orders: GetEquityOrder[]) {
  const now = Date.now()
  return orders
    .filter((o) => o.type === 'Buy' && o.token)
    .reduce((sum, o) => {
      const start = new Date(o.createdAt).getTime()
      const end = o.token.maturity ? new Date(o.token.maturity).getTime() : start
      const elapsedMs = Math.max(0, Math.min(now, end) - start)
      const elapsedDays = elapsedMs / (1000 * 60 * 60 * 24)
      const yieldRate = tokenYield(o.token) / 100
      return sum + orderValue(o) * yieldRate * (elapsedDays / 365)
    }, 0)
}

const PALETTE = ['#0c2620', '#c8a05a', '#2f8f7a', '#7c9885', '#8c6a4f', '#4a5a6a']

export interface AllocationSlice {
  label: string
  percent: number
  color: string
  value: number
}

export function allocationByCategory(orders: GetEquityOrder[]): AllocationSlice[] {
  const buys = orders.filter((o) => o.type === 'Buy' && o.token)
  const total = buys.reduce((sum, o) => sum + orderValue(o), 0)
  if (total === 0) return []

  const byCategory = new Map<string, number>()
  for (const o of buys) {
    const key = o.token.investment_category || 'Other'
    byCategory.set(key, (byCategory.get(key) ?? 0) + orderValue(o))
  }

  return Array.from(byCategory.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([label, value], i) => ({
      label,
      value,
      percent: Math.round((value / total) * 1000) / 10,
      color: PALETTE[i % PALETTE.length],
    }))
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
