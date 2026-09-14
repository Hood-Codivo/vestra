import { ArrowDownToLine, Loader2, Plus } from 'lucide-react'
import { formatMoneyFull } from '../opportunities/tokenFormat'

interface WalletHeroProps {
  balance: number
  isLoading: boolean
  lastUpdated: Date | null
  onFund: () => void
  onWithdraw: () => void
}

export function WalletHero({ balance, isLoading, lastUpdated, onFund, onWithdraw }: WalletHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-vestra-sidebar p-6 md:p-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(246,242,233,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(246,242,233,0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-4 -top-4 h-48 w-48 rounded-full border border-white/10" />

      <div className="relative">
        <p className="font-inter text-xs font-semibold uppercase tracking-wider text-vestra-cream/60">
          Available Balance
        </p>

        {isLoading ? (
          <div className="mt-3 flex items-center gap-2 text-vestra-cream/70">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-inter text-sm">Loading balance...</span>
          </div>
        ) : (
          <div className="mt-2 font-newsreader text-3xl text-white md:text-5xl">
            {formatMoneyFull(balance, 'NGN')}
          </div>
        )}

        <p className="mt-2 font-inter text-sm text-vestra-cream/50">
          {lastUpdated
            ? `Last updated: today · ${lastUpdated.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
            : 'Fetching latest balance...'}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onFund}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-vestra-accent py-4 font-inter text-sm font-semibold text-vestra-sidebar transition-colors hover:bg-vestra-accentHover"
          >
            <Plus className="h-4 w-4" />
            Fund Wallet
          </button>
          <button
            type="button"
            onClick={onWithdraw}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 py-4 font-inter text-sm font-semibold text-white transition-colors hover:bg-white/5"
          >
            <ArrowDownToLine className="h-4 w-4" />
            Withdraw
          </button>
        </div>
      </div>
    </div>
  )
}
