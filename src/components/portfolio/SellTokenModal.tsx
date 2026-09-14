import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { GetEquityOrder } from '../../lib/api/orders'
import { ApiError } from '../../lib/http'
import { useSellToken } from '../../hooks/useSellToken'

interface SellTokenModalProps {
  order: GetEquityOrder | null
  memberId: string | undefined
  onClose: () => void
  onSold: () => void
}

export function SellTokenModal({ order, memberId, onClose, onSold }: SellTokenModalProps) {
  const [amount, setAmount] = useState('')
  const sellTokenMutation = useSellToken()
  const token = order?.token
  const minSell = token?.min_trade?.sell ?? 1

  const handleClose = () => {
    setAmount('')
    sellTokenMutation.reset()
    onClose()
  }

  const handleSubmit = () => {
    if (!memberId || !token) {
      toast.error("We couldn't find your investor profile. Please try again in a moment.")
      return
    }
    const numAmount = Number(amount || '0')
    if (numAmount <= 0) {
      toast.error('Enter a unit amount greater than zero.')
      return
    }

    sellTokenMutation.mutate(
      { memberId, tokenId: token._id, payload: { amount: numAmount, currency: order?.currency ?? 'NGN' } },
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

  return (
    <AnimatePresence>
      {order && token && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.target === e.currentTarget && handleClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-5 top-5 text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-lg font-semibold text-vestra-textDark">Sell {token.name}</h2>
            <p className="mt-1 text-sm text-vestra-textDarkMuted">
              You currently hold {order.amount.toLocaleString('en-US')} units from this order. Enter how many
              units you want to sell.
            </p>

            <label className="mt-5 block">
              <span className="text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
                Units to sell
              </span>
              <input
                type="text"
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))}
                placeholder={String(minSell)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
              />
            </label>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={sellTokenMutation.isPending}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-vestra-sidebar py-3 text-sm font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:opacity-60"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
