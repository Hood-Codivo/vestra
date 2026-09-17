import { AlertTriangle, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { AllocationDonut } from '../components/dashboard/AllocationDonut'
import { KycStatusBanner } from '../components/dashboard/KycStatusBanner'
import { dashboardMetricsList } from '../components/dashboard/dashboardStats'
import { recentActivity } from '../components/dashboard/dashboardMetrics'
import { PerformanceChart } from '../components/dashboard/PerformanceChart'
import { QuickActions } from '../components/dashboard/QuickActions'
import { RecentTransactionsCard } from '../components/dashboard/RecentTransactionsCard'
import { SummaryStatCard } from '../components/dashboard/SummaryStatCard'
import { UpcomingMaturitiesCard } from '../components/dashboard/UpcomingMaturitiesCard'
import { DashboardLayout } from '../components/DashboardLayout'
import { KycModal } from '../components/kyc/KycModal'
import { useAuth } from '../context/AuthContext'
import { useMemberBalance } from '../hooks/useMemberBalance'
import { useMemberTokens } from '../hooks/useMemberTokens'
import { useOrders } from '../hooks/useOrders'
import { useTransactions } from '../hooks/useTransactions'
import { ApiError } from '../lib/http'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 18) return 'Good Afternoon'
  return 'Good Evening'
}

export function Dashboard() {
  const { user } = useAuth()
  const memberId = user?.getEquityMemberId
  const [isKycModalOpen, setIsKycModalOpen] = useState(false)

  const balanceQuery = useMemberBalance(memberId)
  const ordersQuery = useOrders(memberId, 1)
  const memberTokensQuery = useMemberTokens(memberId)
  const transactionsQuery = useTransactions()

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const isLoading =
    balanceQuery.isLoading || ordersQuery.isLoading || memberTokensQuery.isLoading || transactionsQuery.isLoading
  const isError = balanceQuery.isError || ordersQuery.isError || memberTokensQuery.isError || transactionsQuery.isError
  const error = balanceQuery.error ?? ordersQuery.error ?? memberTokensQuery.error ?? transactionsQuery.error

  const orders = ordersQuery.data?.data.data.orders ?? []
  const transactions = transactionsQuery.data?.data ?? []
  const walletBalance = balanceQuery.data?.data.data.GNGN ?? 0

  // Real token balances/value/earnings from GetEquity's ledger - not derived
  // by summing buy/sell orders client-side, which can drift from the truth.
  const holdings = (memberTokensQuery.data?.data.data ?? []).filter((t) => Number(t.balance) > 0)

  const stats = dashboardMetricsList(orders, holdings, walletBalance)
  const activity = recentActivity(orders, transactions)

  return (
    <DashboardLayout
      title={`${getGreeting()}${user ? `, ${user.firstName}` : ''}.`}
      subtitle={today}
      banner={<KycStatusBanner onOpenKyc={() => setIsKycModalOpen(true)} />}
    >
      <div className="space-y-8 pb-12">
        {!memberId ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-sm text-vestra-textDarkMuted">
              We couldn&apos;t find your investor profile yet.
            </p>
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm text-red-600">
              {error instanceof ApiError ? error.message : "We couldn't load your dashboard."}
            </p>
            <button
              type="button"
              onClick={() => {
                balanceQuery.refetch()
                ordersQuery.refetch()
                memberTokensQuery.refetch()
                transactionsQuery.refetch()
              }}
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
                <div key={i} className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
              ))}
            </div>
            <div className="h-20 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-2" />
              <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, i) => (
                <SummaryStatCard key={stat.id} stat={stat} index={i} />
              ))}
            </div>

            <QuickActions />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <PerformanceChart orders={orders} walletBalance={walletBalance} />
              </div>
              <AllocationDonut holdings={holdings} />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RecentTransactionsCard items={activity} />
              </div>
              <UpcomingMaturitiesCard orders={orders} />
            </div>
          </>
        )}
      </div>

      <KycModal isOpen={isKycModalOpen} onClose={() => setIsKycModalOpen(false)} />
    </DashboardLayout>
  )
}
