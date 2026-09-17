import { AlertTriangle, Loader2, Plus, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useMemberBalance } from '../../hooks/useMemberBalance'
import type { FundWalletResponse } from '../../lib/api/wallet'
import { formatMoney, formatMoneyFull } from '../opportunities/tokenFormat'
import { BankTransferModal } from './BankTransferModal'
import { FundWalletModal } from './FundWalletModal'

type FundingResult = FundWalletResponse['data']['data']

const secondaryCurrencies: { key: string; label: string }[] = [
  { key: 'GUSD', label: 'USD' },
  { key: 'GKES', label: 'KES' },
]

export function WalletCard({ memberId }: { memberId: string | undefined }) {
  const [isFundModalOpen, setIsFundModalOpen] = useState(false)
  const [isBankModalOpen, setIsBankModalOpen] = useState(false)
  const [pendingFunding, setPendingFunding] = useState<FundingResult | null>(null)
  const [copiedValue, setCopiedValue] = useState<string | null>(null)
  const { data, isLoading, isError, refetch, isFetching } = useMemberBalance(memberId)

  const balance = data?.data.data
  const nairaBalance = balance?.GNGN ?? 0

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
    refetch()
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-vestra-textDark">Wallet</h2>
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              aria-label="Refresh balance"
              className="text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {isLoading ? (
            <div className="mt-1 flex items-center gap-2 text-vestra-textDarkMuted">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm">Loading balance...</span>
            </div>
          ) : isError ? (
            <div className="mt-1 flex items-center gap-2 text-sm text-red-500">
              <AlertTriangle className="h-4 w-4" />
              Couldn&apos;t load balance
            </div>
          ) : (
            <>
              <p className="mt-1 font-newsreader text-3xl text-vestra-textDark">
                {formatMoneyFull(nairaBalance, 'NGN')}
              </p>
              {secondaryCurrencies.some(({ key }) => (balance?.[key] ?? 0) > 0) && (
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-vestra-textDarkMuted">
                  {secondaryCurrencies
                    .filter(({ key }) => (balance?.[key] ?? 0) > 0)
                    .map(({ key, label }) => (
                      <span key={key}>
                        {formatMoney(balance?.[key] ?? 0, label)} {label}
                      </span>
                    ))}
                </div>
              )}
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsFundModalOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-vestra-sidebar px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
        >
          <Plus className="h-4 w-4" />
          Fund Wallet
        </button>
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
    </div>
  )
}
