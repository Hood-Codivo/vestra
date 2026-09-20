import { AlertTriangle, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { DashboardLayout } from '../components/DashboardLayout'
import { BankTransferModal } from '../components/profile/BankTransferModal'
import { FundWalletModal } from '../components/profile/FundWalletModal'
import { WalletActivityList } from '../components/wallet/WalletActivityList'
import { WalletHero } from '../components/wallet/WalletHero'
import { WalletStats } from '../components/wallet/WalletStats'
import { WithdrawModal } from '../components/wallet/WithdrawModal'
import { useAuth } from '../context/AuthContext'
import { useMemberBalance } from '../hooks/useMemberBalance'
import { useTransactions } from '../hooks/useTransactions'
import { WITHDRAWALS_ENABLED } from '../lib/features'
import type { FundWalletResponse } from '../lib/api/wallet'
import { ApiError } from '../lib/http'

type FundingResult = FundWalletResponse['data']['data']

export function Wallet() {
  const { user } = useAuth()
  const memberId = user?.getEquityMemberId

  const balanceQuery = useMemberBalance(memberId)
  const transactionsQuery = useTransactions()

  const [isFundModalOpen, setIsFundModalOpen] = useState(false)
  const [isBankModalOpen, setIsBankModalOpen] = useState(false)
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false)
  const [pendingFunding, setPendingFunding] = useState<FundingResult | null>(null)
  const [copiedValue, setCopiedValue] = useState<string | null>(null)

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const isError = balanceQuery.isError || transactionsQuery.isError
  const error = balanceQuery.error ?? transactionsQuery.error
  const isLoading = transactionsQuery.isLoading

  const balance = balanceQuery.data?.data.data.GNGN ?? 0
  const transactions = transactionsQuery.data?.data ?? []

  const handleCopy = (value: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedValue(value)
        setTimeout(() => setCopiedValue(null), 2000)
      })
      .catch(() => toast.error('Could not copy.'))
  }

  const handleFunded = (result: FundingResult) => {
    setPendingFunding(result)
    setIsBankModalOpen(true)
    balanceQuery.refetch()
    transactionsQuery.refetch()
  }

  const handleWithdrawn = () => {
    balanceQuery.refetch()
    transactionsQuery.refetch()
  }

  return (
    <DashboardLayout title="Wallet" subtitle={today}>
      <div className="space-y-6 pb-16">
        {isError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 font-inter text-sm text-red-600">
              {error instanceof ApiError ? error.message : "We couldn't load your wallet."}
            </p>
            <button
              type="button"
              onClick={() => {
                balanceQuery.refetch()
                transactionsQuery.refetch()
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 font-inter text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        ) : (
          <>
            <WalletHero
              balance={balance}
              isLoading={balanceQuery.isLoading}
              lastUpdated={balanceQuery.dataUpdatedAt ? new Date(balanceQuery.dataUpdatedAt) : null}
              onFund={() => setIsFundModalOpen(true)}
              onWithdraw={() => setIsWithdrawModalOpen(true)}
            />

            {isLoading ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
                  ))}
                </div>
                <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white" />
              </div>
            ) : (
              <>
                <WalletStats transactions={transactions} />
                <WalletActivityList transactions={transactions} />
              </>
            )}
          </>
        )}
      </div>

      <FundWalletModal
        isOpen={isFundModalOpen}
        memberId={memberId}
        onClose={() => setIsFundModalOpen(false)}
        onFunded={handleFunded}
      />

      <BankTransferModal
        isOpen={isBankModalOpen}
        funding={pendingFunding}
        copiedValue={copiedValue}
        onCopy={handleCopy}
        onClose={() => setIsBankModalOpen(false)}
      />

      {WITHDRAWALS_ENABLED && (
        <WithdrawModal
          isOpen={isWithdrawModalOpen}
          memberId={memberId}
          availableBalance={balance}
          onClose={() => setIsWithdrawModalOpen(false)}
          onWithdrawn={handleWithdrawn}
        />
      )}
    </DashboardLayout>
  )
}
