import { useEffect, useState, Fragment } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Shield,
  Building2,
  Clock,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react'
import { Logo } from '../components/Logo'
const steps = ['Review', 'Processing', 'Success']
type MaturedAsset = {
  id: string
  assetName: string
  principal: string
  earned: string
  payout: string
  yieldRate: string
  maturedOn: string
  currency: 'NGN' | 'USD'
}
const maturedData: Record<string, MaturedAsset> = {
  m1: {
    id: 'm1',
    assetName: 'Nigerian Treasury Bills',
    principal: 'NGN 1,500,000',
    earned: 'NGN 108,000',
    payout: 'NGN 1,608,000',
    yieldRate: '14.4%',
    maturedOn: 'May 02, 2026',
    currency: 'NGN',
  },
  m2: {
    id: 'm2',
    assetName: 'FGN Savings Bond',
    principal: 'NGN 2,000,000',
    earned: 'NGN 324,000',
    payout: 'NGN 2,324,000',
    yieldRate: '16.2%',
    maturedOn: 'Apr 28, 2026',
    currency: 'NGN',
  },
}
const bankAccounts = [
  {
    id: 'bank1',
    bank: 'Guaranty Trust Bank',
    accountNumber: '•••• 4521',
    holder: 'Adewale Okonkwo',
    primary: true,
  },
  {
    id: 'bank2',
    bank: 'Access Bank',
    accountNumber: '•••• 9087',
    holder: 'Adewale Okonkwo',
    primary: false,
  },
]
export function Withdraw() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedBank, setSelectedBank] = useState('bank1')
  const [acknowledged, setAcknowledged] = useState(false)
  const [copied, setCopied] = useState(false)
  const asset = maturedData[id || ''] || maturedData['m1']
  const bank =
    bankAccounts.find((b) => b.id === selectedBank) || bankAccounts[0]
  const txnId =
    // eslint-disable-next-line react-hooks/purity
    'VST-WD-' + Math.random().toString(36).slice(2, 10).toUpperCase()
  useEffect(() => {
    if (currentStep === 1) {
      const timer = setTimeout(() => setCurrentStep(2), 2800)
      return () => clearTimeout(timer)
    }
  }, [currentStep])
  const handleCopy = () => {
    navigator.clipboard.writeText(txnId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  const renderStepContent = () => {
    switch (currentStep) {
      // ============================ STEP 0: REVIEW ============================
      case 0:
        return (
          <motion.div
            key="review"
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -20,
            }}
            transition={{
              duration: 0.25,
            }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                Withdraw Funds
              </h2>
              <p className="text-vestra-textMuted">
                Review your matured investment and confirm the destination
                account.
              </p>
            </div>

            {/* Asset Summary */}
            <div className="glass-card bg-vestra-surface p-5 md:p-6 rounded-2xl border-white/5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-white/5">
                <div>
                  <p className="text-sm text-vestra-textMuted mb-1">
                    {asset.assetName}
                  </p>
                  <p className="text-xs text-vestra-textMuted">
                    Matured on {asset.maturedOn}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border bg-amber-400/10 text-amber-400 border-amber-400/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Matured
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-vestra-textMuted mb-1">
                    Principal
                  </p>
                  <p className="text-lg font-bold text-white">
                    {asset.principal}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-vestra-textMuted mb-1">
                    Earned ({asset.yieldRate})
                  </p>
                  <p className="text-lg font-bold text-green-400">
                    +{asset.earned}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2">
                <p className="text-sm text-vestra-textMuted">Total Payout</p>
                <p className="text-2xl md:text-3xl font-bold text-white">
                  {asset.payout}
                </p>
              </div>
            </div>

            {/* Destination Bank */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white">
                  Destination Account
                </label>
                <button className="text-xs text-vestra-accent hover:underline">
                  + Add new bank
                </button>
              </div>
              <div className="space-y-2">
                {bankAccounts.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBank(b.id)}
                    className={`w-full flex items-center gap-3 sm:gap-4 p-4 rounded-xl border transition-all text-left ${selectedBank === b.id ? 'bg-vestra-accent/10 border-vestra-accent/40' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedBank === b.id ? 'bg-vestra-accent/20' : 'bg-white/5'}`}
                    >
                      <Building2
                        className={`w-5 h-5 ${selectedBank === b.id ? 'text-vestra-accent' : 'text-vestra-textMuted'}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-white">
                          {b.bank}
                        </p>
                        {b.primary && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-vestra-textMuted uppercase tracking-wider">
                            Primary
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-vestra-textMuted break-words">
                        {b.accountNumber} • {b.holder}
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedBank === b.id ? 'border-vestra-accent bg-vestra-accent' : 'border-white/20'}`}
                    >
                      {selectedBank === b.id && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Processing Notice */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-400/5 border border-blue-400/10">
              <Clock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-white mb-1">
                  Settlement in 1 business day
                </p>
                <p className="text-xs text-vestra-textMuted">
                  Funds typically arrive within 24 hours. You'll receive a
                  notification once the transfer is complete.
                </p>
              </div>
            </div>

            {/* Acknowledgement */}
            <label className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/[0.07] transition-colors">
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded accent-vestra-accent cursor-pointer"
              />
              <p className="text-sm text-vestra-textMuted">
                I confirm the destination account details are correct and
                authorize Vestra to release{' '}
                <span className="text-white font-medium">{asset.payout}</span>{' '}
                to {bank.bank} ({bank.accountNumber}).
              </p>
            </label>

            <button
              onClick={() => setCurrentStep(1)}
              disabled={!acknowledged}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/5 disabled:text-vestra-textMuted disabled:cursor-not-allowed text-white font-semibold transition-colors"
            >
              Confirm Withdrawal
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )
      // ============================ STEP 1: PROCESSING ============================
      case 1:
        return (
          <motion.div
            key="processing"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="relative mb-8">
              <motion.div
                className="absolute inset-0 rounded-full bg-vestra-accent/20 blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              <div className="relative w-20 h-20 rounded-full bg-vestra-accent/10 border border-vestra-accent/30 flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-vestra-accent animate-spin" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Processing your withdrawal
            </h2>
            <p className="text-vestra-textMuted max-w-md mb-8">
              Sending {asset.payout} to {bank.bank}. This usually takes a few
              seconds.
            </p>
            <div className="space-y-3 w-full max-w-sm">
              {[
                'Verifying matured investment',
                'Initiating bank transfer',
                'Generating receipt',
              ].map((label, i) => (
                <motion.div
                  key={label}
                  initial={{
                    opacity: 0,
                    x: -10,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: i * 0.6,
                  }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
                >
                  <motion.div
                    initial={{
                      scale: 0,
                    }}
                    animate={{
                      scale: 1,
                    }}
                    transition={{
                      delay: i * 0.6 + 0.3,
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  </motion.div>
                  <span className="text-sm text-white">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )
      // ============================ STEP 2: SUCCESS ============================
      case 2:
        return (
          <motion.div
            key="success"
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.3,
            }}
            className="space-y-8 text-center"
          >
            <div className="flex flex-col items-center pt-6">
              <motion.div
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  delay: 0.1,
                }}
                className="relative mb-6"
              >
                <div className="absolute inset-0 bg-green-400/20 blur-2xl rounded-full" />
                <div className="relative w-20 h-20 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </div>
              </motion.div>

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                Withdrawal Initiated
              </h2>
              <p className="text-vestra-textMuted max-w-md">
                Your funds are on the way. We'll notify you once {bank.bank}{' '}
                confirms the transfer.
              </p>
            </div>

            {/* Amount Card */}
            <div className="glass-card bg-vestra-surface p-5 md:p-8 rounded-2xl border-white/5">
              <p className="text-xs uppercase tracking-wider text-vestra-textMuted mb-2">
                Amount Withdrawn
              </p>
              <p className="text-3xl md:text-4xl font-bold text-white mb-6">
                {asset.payout}
              </p>

              <div className="space-y-3 text-left pt-4 border-t border-white/5">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <span className="text-sm text-vestra-textMuted">
                    Destination
                  </span>
                  <span className="text-sm text-white font-medium">
                    {bank.bank} ({bank.accountNumber})
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <span className="text-sm text-vestra-textMuted">
                    Estimated Arrival
                  </span>
                  <span className="text-sm text-white font-medium">
                    Within 24 hours
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <span className="text-sm text-vestra-textMuted">
                    Transaction ID
                  </span>
                  <button
                    onClick={handleCopy}
                    className="text-sm text-white font-medium font-mono flex items-center gap-2 hover:text-vestra-accent transition-colors"
                  >
                    {txnId}
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-green-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => navigate('/transactions')}
                className="py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
              >
                View Transactions
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                className="py-3 px-6 rounded-full bg-vestra-accent hover:bg-vestra-accentHover text-white font-medium transition-colors"
              >
                Back to Portfolio
              </button>
            </div>
          </motion.div>
        )
      default:
        return null
    }
  }
  return (
    <div className="dashboard-shell min-h-screen bg-slate-50 text-vestra-textDark font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              if (currentStep === 0) navigate('/portfolio')
              else if (currentStep === 2) navigate('/portfolio')
            }}
            disabled={currentStep === 1}
            className="flex items-center gap-2 text-sm text-vestra-textMuted hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
            {currentStep === 2 ? 'Back to Portfolio' : 'Cancel'}
          </button>
          <div className="flex items-center gap-2">
            <Logo size={28} />
            <span className="text-sm font-bold tracking-widest">VESTRA</span>
          </div>
        </div>

        {/* Progress */}
        <div className="max-w-3xl mx-auto px-6 pb-5">
          <div className="flex items-center gap-2">
            {steps.map((step, i) => (
              <Fragment key={step}>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${i < currentStep ? 'bg-green-400 text-vestra-bg' : i === currentStep ? 'bg-vestra-accent text-white' : 'bg-white/10 text-vestra-textMuted'}`}
                  >
                    {i < currentStep ? <Check className="w-3 h-3" /> : i + 1}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:block ${i <= currentStep ? 'text-white' : 'text-vestra-textMuted'}`}
                  >
                    {step}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-px transition-colors ${i < currentStep ? 'bg-green-400' : 'bg-white/10'}`}
                  />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {!maturedData[id || ''] && (
          <div className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-amber-400/5 border border-amber-400/10">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-sm text-vestra-textMuted">
              Showing demo data — investment <code>{id}</code> not found.
            </p>
          </div>
        )}
        <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>
      </main>

      {/* Trust Footer */}
      <footer className="max-w-3xl mx-auto px-4 sm:px-6 pb-10 pt-4">
        <div className="flex justify-center items-center gap-2 text-xs text-vestra-textMuted">
          <Shield className="w-3.5 h-3.5" />
          Secured by Vestra — Bank-grade encryption
        </div>
      </footer>
    </div>
  )
}
