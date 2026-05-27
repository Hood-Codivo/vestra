import { Link } from 'react-router-dom'
import { DashboardLayout } from '../components/DashboardLayout'
import { motion } from 'framer-motion'
import { ArrowLeft, Lock, Calendar, FileText, ExternalLink } from 'lucide-react'
const mockVault = {
  id: 'v1',
  assetName: '364 Day VTBILL',
  principal: 'NGN 2,400,000',
  currentValue: 'NGN 2,580,000',
  maturityValue: 'NGN 2,779,200',
  yieldRate: '15.8%',
  status: 'Frozen',
  startDate: 'Oct 12, 2025',
  maturityDate: 'Oct 12, 2026',
  progress: 45,
  daysLeft: 182,
  txHash: '0x8f...3a9b',
}
export function VaultDetails() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-10 md:space-y-12 pb-20">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20 mb-6">
              <Lock className="w-4 h-4" />
              Vault Frozen
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {mockVault.assetName}
            </h1>
            <p className="text-vestra-textMuted flex flex-wrap items-center gap-2">
              <FileText className="w-4 h-4" />
              Smart Contract:{' '}
              <span className="font-mono text-white">{mockVault.txHash}</span>
              <ExternalLink className="w-3 h-3 hover:text-white cursor-pointer" />
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-sm text-vestra-textMuted mb-1 uppercase tracking-wider font-semibold">
              Current Value
            </p>
            <p className="text-3xl md:text-4xl font-bold text-gradient">
              {mockVault.currentValue}
            </p>
          </div>
        </div>

        {/* Progress Visualization */}
        <section className="glass-card bg-white/5 p-5 md:p-8 rounded-3xl border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-vestra-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-sm text-vestra-textMuted mb-1">
                  Time to Maturity
                </p>
                <p className="text-xl md:text-2xl font-semibold text-white">
                  {mockVault.daysLeft} Days Left
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-vestra-textMuted mb-1">Progress</p>
                <p className="text-xl md:text-2xl font-semibold text-white">
                  {mockVault.progress}%
                </p>
              </div>
            </div>

            <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden mb-8 border border-white/5">
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${mockVault.progress}%`,
                }}
                transition={{
                  duration: 1.5,
                  ease: 'easeOut',
                }}
                className="h-full bg-gradient-to-r from-vestra-accent to-blue-400 rounded-full relative"
              >
                <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse" />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-vestra-textMuted" />
                </div>
                <div>
                  <p className="text-xs text-vestra-textMuted uppercase tracking-wider">
                    Start Date
                  </p>
                  <p className="font-medium text-white">
                    {mockVault.startDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:justify-end sm:text-right">
                <div>
                  <p className="text-xs text-vestra-textMuted uppercase tracking-wider">
                    Maturity Date
                  </p>
                  <p className="font-medium text-white">
                    {mockVault.maturityDate}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-vestra-textMuted" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-sm text-vestra-textMuted mb-2">
              Principal Deposited
            </p>
            <p className="text-xl md:text-2xl font-bold text-white">
              {mockVault.principal}
            </p>
          </div>
          <div className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-sm text-vestra-textMuted mb-2">
              Fixed Yield Rate
            </p>
            <p className="text-xl md:text-2xl font-bold text-green-400">
              +{mockVault.yieldRate}
            </p>
          </div>
          <div className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-sm text-vestra-textMuted mb-2">
              Value at Maturity
            </p>
            <p className="text-xl md:text-2xl font-bold text-white">
              {mockVault.maturityValue}
            </p>
          </div>
        </section>

        {/* Trust & Compliance */}
        <section className="py-8 border-t border-white/10">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-vestra-textMuted mb-6">
            Compliance & Security
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-vestra-textMuted mt-2 shrink-0" />
              <p className="text-sm text-vestra-textMuted leading-relaxed">
                Tokens are non-transferable between wallets to prevent
                unlicensed secondary trading.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-vestra-textMuted mt-2 shrink-0" />
              <p className="text-sm text-vestra-textMuted leading-relaxed">
                Funds cannot be claimed until real-world settlement of the bond
                is confirmed.
              </p>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
