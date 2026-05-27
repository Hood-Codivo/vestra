import { useState } from 'react'
import { DashboardLayout } from '../components/DashboardLayout'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Layers,
  Download,
  Filter,
} from 'lucide-react'
type FilterType = 'all' | 'deposit' | 'investment' | 'payout'
const filters: {
  id: FilterType
  label: string
}[] = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'deposit',
    label: 'Deposit',
  },
  {
    id: 'investment',
    label: 'Investment Creation',
  },
  {
    id: 'payout',
    label: 'Maturity Payout',
  },
]
const transactions = [
  {
    id: 1,
    type: 'deposit' as FilterType,
    title: 'NGN Deposit',
    date: 'Today, 10:24 AM',
    source: 'Bank Transfer',
    amount: '+NGN 5,000,000.00',
    isCredit: true,
    status: 'Completed',
  },
  {
    id: 2,
    type: 'investment' as FilterType,
    title: 'Created 182-Day Investment',
    date: 'Yesterday, 14:30 PM',
    source: 'vTBILL-8492',
    amount: '-NGN 2,400,000.00',
    isCredit: false,
    status: 'Completed',
  },
  {
    id: 3,
    type: 'deposit' as FilterType,
    title: 'NGN Deposit',
    date: 'Yesterday, 14:15 PM',
    source: 'Bank Transfer',
    amount: '+NGN 2,400,000.00',
    isCredit: true,
    status: 'Completed',
  },
  {
    id: 4,
    type: 'payout' as FilterType,
    title: 'Investment Matured',
    date: 'Oct 12, 2025',
    source: 'vTBILL-1102',
    amount: '+NGN 1,150,000.00',
    isCredit: true,
    status: 'Completed',
  },
  {
    id: 5,
    type: 'investment' as FilterType,
    title: 'Created 91-Day Investment',
    date: 'Jul 12, 2025',
    source: 'vTBILL-1102',
    amount: '-NGN 1,000,000.00',
    isCredit: false,
    status: 'Completed',
  },
  {
    id: 6,
    type: 'deposit' as FilterType,
    title: 'USD Deposit',
    date: 'Jan 15, 2025',
    source: 'Wire Transfer',
    amount: '+$5,000.00',
    isCredit: true,
    status: 'Completed',
  },
  {
    id: 7,
    type: 'investment' as FilterType,
    title: 'Created Eurobond Position',
    date: 'Jan 15, 2025',
    source: 'EUROBOND-0001',
    amount: '-$5,000.00',
    isCredit: false,
    status: 'Completed',
  },
  {
    id: 8,
    type: 'payout' as FilterType,
    title: 'Eurobond Coupon Payment',
    date: 'Jul 15, 2025',
    source: 'EUROBOND-0001',
    amount: '+$250.00',
    isCredit: true,
    status: 'Completed',
  },
]
function getIcon(type: FilterType, isCredit: boolean) {
  if (type === 'investment') return Layers
  if (isCredit) return ArrowDownLeft
  return ArrowUpRight
}
function getIconColors(type: FilterType) {
  if (type === 'investment') return 'bg-vestra-accent/20 text-vestra-accent'
  if (type === 'payout') return 'bg-green-500/20 text-green-400'
  return 'bg-blue-500/20 text-blue-400'
}
export function Transactions() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  const filtered =
    activeFilter === 'all'
      ? transactions
      : transactions.filter((t) => t.type === activeFilter)
  return (
    <DashboardLayout>
      <div className="space-y-8 md:space-y-10 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-5">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
              Transactions
            </h1>
            <p className="text-vestra-textMuted text-base md:text-lg">
              History of your deposits, yields, and withdrawals.
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white transition-colors sm:self-start">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="glass-card rounded-2xl p-4 md:p-6 bg-vestra-surface">
          <div className="flex items-center gap-3 flex-wrap">
            <Filter className="w-4 h-4 text-vestra-textMuted" />
            <span className="text-sm text-vestra-textMuted mr-1">Filter:</span>
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter.id ? 'bg-white text-vestra-bg' : 'bg-white/5 text-vestra-textMuted hover:bg-white/10 hover:text-white border border-white/10'}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction List */}
        <div className="glass-card rounded-2xl bg-vestra-surface overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: 0.15,
              }}
            >
              {filtered.length > 0 ? (
                <div className="divide-y divide-white/5">
                  {filtered.map((tx, i) => {
                    const Icon = getIcon(tx.type, tx.isCredit)
                    const iconColors = getIconColors(tx.type)
                    return (
                      <motion.div
                        key={tx.id}
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: i * 0.03,
                        }}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 md:px-6 py-5 hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-4 w-full min-w-0">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${iconColors}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-white">{tx.title}</p>
                            <p className="text-sm text-vestra-textMuted break-words">
                              {tx.date} <span className="mx-1.5">•</span>{' '}
                              <span className="font-mono text-xs">
                                {tx.source}
                              </span>
                            </p>
                          </div>
                        </div>
                        <div className="w-full sm:w-auto sm:text-right">
                          <p
                            className={`font-semibold ${tx.isCredit ? 'text-green-400' : 'text-white'}`}
                          >
                            {tx.amount}
                          </p>
                          <div className="flex items-center gap-1.5 justify-end mt-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            <span className="text-xs text-vestra-textMuted">
                              {tx.status}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              ) : (
                <div className="py-16 text-center">
                  <p className="text-vestra-textMuted">
                    No transactions found for this filter.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  )
}
