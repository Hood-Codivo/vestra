import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ImageOff, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { GetEquityMemberTokenBalance, GetEquityToken } from '../../lib/api/tokens'
import {
  formatDate,
  formatMoney,
  formatMoneyFull,
  formatTenor,
  getTokenStatus,
  tokenProgress,
  tokenStatusStyles,
  tokenYield,
} from './tokenFormat'

function stripHtml(html: string) {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function isHolding(
  token: GetEquityToken | GetEquityMemberTokenBalance,
): token is GetEquityMemberTokenBalance {
  return 'balance' in token
}

interface TokenDetailsModalProps {
  token: GetEquityToken | GetEquityMemberTokenBalance | null
  onClose: () => void
}

export function TokenDetailsModal({ token, onClose }: TokenDetailsModalProps) {
  const navigate = useNavigate()
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    if (!token) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [token])

  if (!token) return null

  const status = getTokenStatus(token)
  const about = token.asset?.about ? stripHtml(token.asset.about) : null
  const holding = isHolding(token) ? token : null
  const progress = tokenProgress(token)

  const stats: { label: string; value: string }[] = [
    { label: 'Annual Yield', value: `${tokenYield(token)}%` },
    { label: 'Duration', value: formatTenor(token.tenor) },
    { label: 'Minimum', value: formatMoney(token.min_trade?.buy ?? 0, token.currency) },
    { label: 'Maximum', value: formatMoney(token.max_trade?.buy ?? 0, token.currency) },
    { label: 'Risk', value: token.risk },
    { label: 'Payout', value: token.payout_frequency },
    { label: 'Maturity', value: formatDate(token.maturity) },
    { label: 'Custodian', value: token.custodian ?? '—' },
    { label: 'Rating', value: token.rating ?? '—' },
    { label: 'Country', value: token.country },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-black/40"
      >
        <div
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="flex min-h-full items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.15 }}
            className="relative flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <div className="relative h-36 w-full shrink-0 bg-slate-50">
              {token.image && !imageFailed ? (
                <img
                  src={token.image}
                  alt={token.name}
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-contain p-6"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-slate-300">
                  <ImageOff className="h-10 w-10" />
                </div>
              )}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-vestra-textDark shadow-sm transition-colors hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
              <span
                className={`absolute left-4 top-4 rounded-full px-2.5 py-1 text-xs font-medium shadow-sm ${tokenStatusStyles[status]}`}
              >
                {status}
              </span>
            </div>

            <div className="overflow-y-auto p-6">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-vestra-textDark">
                {token.investment_category}
              </span>
              <h2 className="mt-3 font-newsreader text-2xl text-vestra-textDark">{token.name}</h2>
              <p className="text-sm text-vestra-textDarkMuted">{token.symbol}</p>

              {about && <p className="mt-4 text-sm leading-relaxed text-vestra-textDarkMuted">{about}</p>}

              {holding && (
                <div className="mt-4 grid grid-cols-3 gap-4 rounded-xl bg-vestra-sidebar/5 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Your Balance</p>
                    <p className="mt-1 truncate font-medium text-vestra-textDark">
                      {Number(holding.balance).toLocaleString('en-US')} units
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Current Value</p>
                    <p className="mt-1 truncate font-medium text-vestra-textDark">
                      {formatMoneyFull(holding.value, holding.currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Monthly Interest</p>
                    <p className="mt-1 truncate font-medium text-vestra-teal">
                      {holding.monthly_interest}%
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">{stat.label}</p>
                    <p className="mt-1 truncate font-medium text-vestra-textDark">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <div className="flex justify-between text-xs text-vestra-textDarkMuted">
                  <span>Subscription</span>
                  <span>{progress.toFixed(1)}% filled</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${progress}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-vestra-sidebar to-vestra-accent"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose()
                  navigate(`/invest/${token._id}`)
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-vestra-sidebar px-6 py-3.5 font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep"
              >
                Invest Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
