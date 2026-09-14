import { AlertTriangle, ArrowRight, RefreshCw, ShieldOff } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActiveInvestmentCard } from '../components/portfolio/ActiveInvestmentCard'
import { MaturedInvestmentCard } from '../components/portfolio/MaturedInvestmentCard'
import { isMatured } from '../components/portfolio/orderFormat'
import { portfolioStats } from '../components/portfolio/portfolioStats'
import { SellTokenModal } from '../components/portfolio/SellTokenModal'
import { SummaryStatCard } from '../components/dashboard/SummaryStatCard'
import { DashboardLayout } from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { useMemberBalance } from '../hooks/useMemberBalance'
import { useOrders } from '../hooks/useOrders'
import type { GetEquityOrder } from '../lib/api/orders'
import { ApiError } from '../lib/http'

export function Portfolio() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const memberId = user?.getEquityMemberId
  const [sellOrder, setSellOrder] = useState<GetEquityOrder | null>(null)

  const ordersQuery = useOrders(memberId, 1)
  const balanceQuery = useMemberBalance(memberId)

  const orders = useMemo(() => ordersQuery.data?.data.data.orders ?? [], [ordersQuery.data])
  const walletBalance = balanceQuery.data?.data.data.GNGN ?? 0

  const holdings = useMemo(() => orders.filter((o) => o.type === 'Buy' && o.token), [orders])
  const activeHoldings = useMemo(() => holdings.filter((o) => !isMatured(o)), [holdings])
  const maturedHoldings = useMemo(() => holdings.filter((o) => isMatured(o)), [holdings])

  const categoryLabel = useMemo(() => {
    const categories = new Set(activeHoldings.map((o) => o.token.investment_category))
    if (categories.size === 0) return ''
    if (categories.size === 1) return `All ${[...categories][0]}`
    return `${categories.size} categories`
  }, [activeHoldings])

  const isLoading = ordersQuery.isLoading || balanceQuery.isLoading
  const isError = ordersQuery.isError || balanceQuery.isError
  const error = ordersQuery.error ?? balanceQuery.error

  const stats = portfolioStats(orders, walletBalance)

  const handleWithdraw = () => navigate('/wallet')

  const refetchAll = () => {
    ordersQuery.refetch()
    balanceQuery.refetch()
  }

  return (
    <DashboardLayout
      title="Portfolio"
      subtitle={`Updated ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}`}
    >
      <div className="space-y-8 pb-16 font-inter">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-newsreader text-3xl text-vestra-textDark md:text-4xl">Your Portfolio</h1>
            <p className="mt-1 max-w-xl text-sm text-vestra-textDarkMuted">
              Monitor your investments, track returns, and make informed financial decisions.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={refetchAll}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => navigate('/assets')}
              className="flex items-center gap-2 rounded-full bg-vestra-sidebar px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              Invest More
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!memberId ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <ShieldOff className="mx-auto h-8 w-8 text-vestra-textDarkMuted" />
            <p className="mt-3 text-sm text-vestra-textDarkMuted">
              We couldn&apos;t find your investor profile yet.
            </p>
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm text-red-600">
              {error instanceof ApiError ? error.message : "We couldn't load your portfolio."}
            </p>
            <button
              type="button"
              onClick={refetchAll}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        ) : isLoading ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white" />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white" />
              ))}
            </div>
          </div>
        ) : holdings.length === 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, i) => (
                <SummaryStatCard key={stat.id} stat={stat} index={i} />
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <h3 className="text-lg font-semibold text-vestra-textDark">No investments yet</h3>
              <p className="mt-2 text-sm text-vestra-textDarkMuted">
                Investments you make will show up here as positions.
              </p>
              <button
                type="button"
                onClick={() => navigate('/assets')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
              >
                Browse Investments
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, i) => (
                <SummaryStatCard key={stat.id} stat={stat} index={i} />
              ))}
            </div>

            {activeHoldings.length > 0 && (
              <div>
                <h2 className="font-newsreader text-2xl text-vestra-textDark">Active Investments</h2>
                <p className="mt-1 text-sm text-vestra-textDarkMuted">
                  {activeHoldings.length} position{activeHoldings.length === 1 ? '' : 's'}
                  {categoryLabel && ` · ${categoryLabel}`}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {activeHoldings.map((order, i) => (
                    <ActiveInvestmentCard
                      key={order._id}
                      order={order}
                      index={i}
                      onViewDetails={() => navigate(`/assets/${order.token._id}`)}
                      onSell={() => setSellOrder(order)}
                    />
                  ))}
                </div>
              </div>
            )}

            {maturedHoldings.length > 0 && (
              <div>
                <h2 className="font-newsreader text-2xl text-vestra-textDark">Matured Investments</h2>
                <p className="mt-1 text-sm text-vestra-textDarkMuted">
                  {maturedHoldings.length} position{maturedHoldings.length === 1 ? '' : 's'} ready for action
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {maturedHoldings.map((order, i) => (
                    <MaturedInvestmentCard
                      key={order._id}
                      order={order}
                      index={i}
                      onReinvest={() => navigate(`/invest/${order.token._id}`)}
                      onWithdraw={handleWithdraw}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <SellTokenModal
        order={sellOrder}
        memberId={memberId}
        onClose={() => setSellOrder(null)}
        onSold={() => {
          setSellOrder(null)
          refetchAll()
        }}
      />
    </DashboardLayout>
  )
}
