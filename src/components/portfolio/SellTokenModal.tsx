import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ImageOff, Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import type { GetEquityMemberTokenBalance } from '../../lib/api/tokens'
import { ApiError } from '../../lib/http'
import { useSellToken } from '../../hooks/useSellToken'
import { formatMoneyFull } from '../opportunities/tokenFormat'

interface SellTokenModalProps {
  token: GetEquityMemberTokenBalance | null
  memberId: string | undefined
  onClose: () => void
  onSold: () => void
}

function formatUnits(value: number) {
  return value.toLocaleString('en-US', { maximumFractionDigits: 4 })
}

export function SellTokenModal({ token, memberId, onClose, onSold }: SellTokenModalProps) {
  const [amount, setAmount] = useState('')
  const [imageFailed, setImageFailed] = useState(false)
  const sellTokenMutation = useSellToken()

  const minSell = token?.min_trade?.sell ?? 1
  const balance = Number(token?.balance ?? 0)
  const numAmount = Number(amount || '0')
  const sellPrice = token?.price?.sell ?? 0
  const estimatedValue = numAmount * sellPrice
  const exceedsBalance = numAmount > balance

  const handleClose = () => {
    setAmount('')
    setImageFailed(false)
    sellTokenMutation.reset()
    onClose()
  }

  const handleSubmit = () => {
    if (!memberId || !token) {
      toast.error("We couldn't find your investor profile. Please try again in a moment.")
      return
    }
    if (numAmount <= 0) {
      toast.error('Enter a unit amount greater than zero.')
      return
    }
    if (exceedsBalance) {
      toast.error(`You only hold ${formatUnits(balance)} units of this investment.`)
      return
    }

    sellTokenMutation.mutate(
      { memberId, tokenId: token._id, payload: { amount: numAmount, currency: token.currency } },
      {
        onSuccess: (response) => {
          toast.success(response.message)
          setAmount('')
          onSold()
        },
        onError: (error) => {
          const message =
            error instanceof ApiError ? error.message : "We couldn't submit your sell order. Please try again."
          toast.error(message)
        },
      },
    )
  }

  return createPortal(
    <AnimatePresence>
      {token && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.target === e.currentTarget && handleClose()}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white font-inter shadow-xl"
          >
            <div className="flex items-start gap-4 border-b border-slate-100 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
                {token.image && !imageFailed ? (
                  <img
                    src={token.image}
                    alt={token.name}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-contain p-1"
                  />
                ) : (
                  <ImageOff className="h-5 w-5 text-slate-300" />
                )}
              </div>
              <div className="min-w-0 flex-1 pr-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">Sell</p>
                <h2 className="mt-0.5 line-clamp-2 text-lg font-semibold leading-snug text-vestra-textDark">
                  {token.name}
                </h2>
                <p className="text-sm text-vestra-textDarkMuted">{token.symbol}</p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-vestra-textDarkMuted transition-colors hover:bg-slate-100 hover:text-vestra-textDark"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Your balance</p>
                  <p className="mt-1 font-medium text-vestra-textDark">{formatUnits(balance)} units</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Current value</p>
                  <p className="mt-1 font-medium text-vestra-textDark">{formatMoneyFull(token.value, token.currency)}</p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="sell-units" className="text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
                    Units to sell
                  </label>
                  <button
                    type="button"
                    onClick={() => setAmount(String(balance))}
                    className="text-xs font-semibold text-vestra-accent transition-colors hover:text-vestra-accentHover"
                  >
                    Max
                  </button>
                </div>
                <div className="relative mt-2">
                  <input
                    id="sell-units"
                    type="text"
                    inputMode="decimal"
                    autoFocus
                    value={amount}
                    onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))}
                    placeholder={String(minSell)}
                    className={`w-full rounded-xl border px-4 py-3 pr-16 text-vestra-textDark focus:outline-none focus:ring-1 ${
                      exceedsBalance
                        ? 'border-red-300 focus:border-red-400 focus:ring-red-400'
                        : 'border-slate-200 focus:border-vestra-accent focus:ring-vestra-accent'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-vestra-textDarkMuted">
                    units
                  </span>
                </div>
                <p className={`mt-2 text-xs ${exceedsBalance ? 'text-red-500' : 'text-vestra-textDarkMuted'}`}>
                  {exceedsBalance
                    ? `You only hold ${formatUnits(balance)} units.`
                    : `Minimum sell: ${formatUnits(minSell)} units`}
                </p>
              </div>

              {numAmount > 0 && sellPrice > 0 && !exceedsBalance && (
                <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm">
                  <span className="text-vestra-textDarkMuted">Estimated value</span>
                  <span className="font-semibold text-vestra-textDark">
                    {formatMoneyFull(estimatedValue, token.currency)}
                  </span>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={sellTokenMutation.isPending}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-vestra-sidebar py-3 text-sm font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sellTokenMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Confirm Sell
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
