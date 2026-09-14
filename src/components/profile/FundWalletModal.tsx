import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useFundWallet } from '../../hooks/useFundWallet'
import { ApiError } from '../../lib/http'
import type { FundWalletResponse } from '../../lib/api/wallet'
import { formatMoneyFull } from '../opportunities/tokenFormat'

interface FundWalletModalProps {
  isOpen: boolean
  memberId: string | undefined
  onClose: () => void
  onFunded: (result: FundWalletResponse['data']['data']) => void
}

const QUICK_AMOUNTS = [50_000, 100_000, 500_000, 1_000_000]
const MINIMUM_AMOUNT = 10_000

export function FundWalletModal({ isOpen, memberId, onClose, onFunded }: FundWalletModalProps) {
  const [amount, setAmount] = useState('')
  const fundWalletMutation = useFundWallet()

  const numAmount = Number(amount || '0')
  const isValid = numAmount >= MINIMUM_AMOUNT

  const handleClose = () => {
    setAmount('')
    onClose()
  }

  const handleSubmit = () => {
    if (!memberId) {
      toast.error("We couldn't find your investor profile. Please try again in a moment.")
      return
    }
    if (!isValid) {
      toast.error(`Enter at least ${formatMoneyFull(MINIMUM_AMOUNT, 'NGN')}.`)
      return
    }

    fundWalletMutation.mutate(
      { memberId, payload: { amount: numAmount, currency: 'NGN', paymentMethod: 'bank_transfer' } },
      {
        onSuccess: (response) => {
          toast.success(response.message)
          onFunded(response.data.data)
          setAmount('')
          onClose()
        },
        onError: (error) => {
          const message =
            error instanceof ApiError ? error.message : "We couldn't start wallet funding. Please try again."
          toast.error(message)
        },
      },
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Back"
                  className="mt-1 text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                  <h2 className="font-newsreader text-2xl text-vestra-textDark">Fund NGN Wallet</h2>
                  <p className="mt-1 text-sm text-vestra-textDarkMuted">Bank Transfer · Fee: 0.5%</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-6 text-sm text-vestra-textDarkMuted">Amount to add</p>
            <div className="mt-2 rounded-2xl border border-slate-200 px-5 py-5">
              <input
                type="text"
                inputMode="numeric"
                autoFocus
                value={formatMoneyFull(numAmount, 'NGN')}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                className={`w-full bg-transparent font-newsreader text-3xl outline-none sm:text-4xl ${
                  numAmount > 0 ? 'text-vestra-textDark' : 'text-slate-400'
                }`}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(String(amt))}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-vestra-textDark transition-colors hover:border-vestra-accent hover:bg-vestra-accent/5"
                >
                  {formatMoneyFull(amt, 'NGN')}
                </button>
              ))}
            </div>

            <p className="mt-3 text-sm text-vestra-textDarkMuted">
              Minimum {formatMoneyFull(MINIMUM_AMOUNT, 'NGN')}.
            </p>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isValid || fundWalletMutation.isPending}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-vestra-sidebar py-4 text-base font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-white"
            >
              {fundWalletMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating account...
                </>
              ) : (
                'Continue'
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
