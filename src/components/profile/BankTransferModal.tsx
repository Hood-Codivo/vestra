import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Copy, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import type { FundWalletResponse } from '../../lib/api/wallet'
import { formatMoneyFull } from '../opportunities/tokenFormat'

type FundingResult = FundWalletResponse['data']['data']

interface BankTransferModalProps {
  isOpen: boolean
  funding: FundingResult | null
  copiedValue: string | null
  onCopy: (value: string) => void
  onClose: () => void
}

// The API returns "YYYY-MM-DD HH:mm:ss" (space-separated, no timezone) -
// that form isn't part of the standardized date grammar, so browsers parse
// it inconsistently (Invalid Date in some engines). Swapping the space for
// "T" makes it valid ISO 8601 without changing the represented moment, so
// every browser parses it the same way.
function parseExpiry(expiresAt: string) {
  const isoLike = expiresAt.includes('T') ? expiresAt : expiresAt.replace(' ', 'T')
  const time = new Date(isoLike).getTime()
  return Number.isNaN(time) ? null : time
}

function useCountdown(expiresAt: string | undefined) {
  const [remaining, setRemaining] = useState('--:--')

  useEffect(() => {
    if (!expiresAt) return
    const target = parseExpiry(expiresAt)
    if (target === null) return

    const tick = () => {
      const diff = Math.max(0, target - Date.now())
      const minutes = Math.floor(diff / 60_000)
      const seconds = Math.floor((diff % 60_000) / 1000)
      setRemaining(`${minutes}:${seconds.toString().padStart(2, '0')}`)
    }

    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [expiresAt])

  return remaining
}

function CopyRow({
  label,
  value,
  valueClass,
  copyable,
  copiedValue,
  onCopy,
}: {
  label: string
  value: string
  valueClass?: string
  copyable?: boolean
  copiedValue: string | null
  onCopy: (value: string) => void
}) {
  const isCopied = copiedValue === value
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm text-vestra-textDarkMuted">{label}</p>
        <p className={`mt-1 truncate font-newsreader text-lg ${valueClass ?? 'text-vestra-textDark'}`}>{value}</p>
      </div>
      {copyable && (
        <button
          type="button"
          onClick={() => onCopy(value)}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-vestra-textDarkMuted transition-colors hover:border-vestra-accent hover:text-vestra-textDark"
        >
          {isCopied ? (
            <>
              <Check className="h-3.5 w-3.5 text-vestra-teal" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      )}
    </div>
  )
}

export function BankTransferModal({ isOpen, funding, copiedValue, onCopy, onClose }: BankTransferModalProps) {
  const { user } = useAuth()
  const countdown = useCountdown(funding?.virtualAccount.expiresAt)
  const accountName = user ? `VESTRA / ${user.firstName} ${user.lastName}`.toUpperCase() : 'VESTRA'

  return (
    <AnimatePresence>
      {isOpen && funding && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 rounded-xl border border-vestra-accent/30 bg-vestra-accent/10 px-4 py-3">
              <Clock className="h-4 w-4 shrink-0 text-vestra-accent" />
              <p className="text-sm text-vestra-textDark">
                Account expires in <span className="font-semibold">{countdown}</span> — unique to this transaction
              </p>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-vestra-sidebar text-sm font-semibold text-white">
                  {funding.virtualAccount.bankName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-vestra-textDark">
                    {funding.virtualAccount.bankName}
                  </p>
                  <p className="text-xs text-vestra-textDarkMuted">Virtual Account · One-time use</p>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                <CopyRow
                  label="Account Number"
                  value={funding.virtualAccount.accountNumber}
                  copyable
                  copiedValue={copiedValue}
                  onCopy={onCopy}
                />
                <CopyRow label="Account Name" value={accountName} copiedValue={copiedValue} onCopy={onCopy} />
                <CopyRow
                  label="Amount (exact)"
                  value={formatMoneyFull(funding.amountToPay, funding.currency)}
                  valueClass="text-vestra-teal"
                  copyable
                  copiedValue={copiedValue}
                  onCopy={onCopy}
                />
                <CopyRow
                  label="Narration / Reference"
                  value={funding.reference}
                  copyable
                  copiedValue={copiedValue}
                  onCopy={onCopy}
                />
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-vestra-textDarkMuted">
              Do not close this page. Your payment activates automatically once your transfer is confirmed,
              usually within minutes.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-vestra-sidebar py-4 text-base font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <Check className="h-4 w-4" />
              I&apos;ve Transferred the Funds
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
