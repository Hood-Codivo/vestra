import { motion } from 'framer-motion'
import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import type { GetEquityMemberTokenBalance } from '../../lib/api/tokens'
import { formatMoneyFull } from '../opportunities/tokenFormat'

interface MaturedInvestmentCardProps {
  token: GetEquityMemberTokenBalance
  index: number
  onReinvest: () => void
  onWithdraw: () => void
}

export function MaturedInvestmentCard({ token, index, onReinvest, onWithdraw }: MaturedInvestmentCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const maturedOn = token.maturity ? new Date(token.maturity) : null
  const daysAgo = maturedOn ? Math.max(0, Math.floor((Date.now() - maturedOn.getTime()) / (1000 * 60 * 60 * 24))) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.05, duration: 0.35, ease: 'easeOut' }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-vestra-textDark">{token.name}</p>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-vestra-textDarkMuted">
            {daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}
          </span>
          <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-slate-100 bg-slate-50">
            {token.image && !imageFailed ? (
              <img
                src={token.image}
                alt={token.name}
                onError={() => setImageFailed(true)}
                className="h-full w-full object-contain p-0.5"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-300">
                <ImageOff className="h-3 w-3" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 flex justify-between text-xs text-vestra-textDarkMuted">
        <div>
          <p className="uppercase tracking-wider">Matures</p>
          <p className="mt-0.5 text-sm font-medium text-vestra-textDark">
            {maturedOn ? maturedOn.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
          </p>
        </div>
        <div className="text-right">
          <p className="uppercase tracking-wider">Payout</p>
          <p className="mt-0.5 text-sm font-medium text-vestra-textDark">{formatMoneyFull(token.value, token.currency)}</p>
        </div>
      </div>

      <p className="mt-3 text-sm font-medium text-vestra-teal">
        Net gain {token.earnings >= 0 ? '+' : ''}
        {formatMoneyFull(token.earnings, token.currency)}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onReinvest}
          className="rounded-lg bg-vestra-sidebar py-2 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
        >
          Reinvest
        </button>
        <button
          type="button"
          onClick={onWithdraw}
          className="rounded-lg border border-slate-200 py-2 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
        >
          Withdraw
        </button>
      </div>
    </motion.div>
  )
}
