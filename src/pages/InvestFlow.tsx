import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Shield,
} from 'lucide-react'
const steps = ['Amount', 'Review', 'Processing', 'Success']
const assetData: Record<
  string,
  {
    name: string
    currency: 'NGN' | 'USD'
    yieldRate: number
    minInvestment: number
    tenureLabel: string
    isEurobond?: boolean
  }
> = {
  ntb: {
    name: 'Nigerian Treasury Bills',
    currency: 'NGN',
    yieldRate: 0.158,
    minInvestment: 50000,
    tenureLabel: '364 Days',
  },
  'fgn-bond': {
    name: 'FGN Bond',
    currency: 'NGN',
    yieldRate: 0.185,
    minInvestment: 100000,
    tenureLabel: '10 Years',
  },
  'fgn-savings-bond': {
    name: 'FGN Savings Bond',
    currency: 'NGN',
    yieldRate: 0.135,
    minInvestment: 5000,
    tenureLabel: '3 Years',
  },
  eurobond: {
    name: 'FGN Eurobond',
    currency: 'USD',
    yieldRate: 0.1,
    minInvestment: 1000,
    tenureLabel: '10 Years',
    isEurobond: true,
  },
}
export function InvestFlow() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const asset = assetData[id || ''] || assetData['fgn-bond'] // Fallback
  const [amount, setAmount] = useState(asset.isEurobond ? '5000' : '1000000')
  useEffect(() => {
    if (currentStep === 2) {
      const timer = setTimeout(() => setCurrentStep(3), 3000)
      return () => clearTimeout(timer)
    }
  }, [currentStep])
  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep((c) => c + 1)
  }
  const renderStepContent = () => {
    const numAmount = parseInt(amount || '0')
    const isAmountValid = numAmount >= asset.minInvestment
    switch (currentStep) {
      case 0:
        return (
          <motion.div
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
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Enter Amount
              </h2>
              <p className="text-vestra-textMuted">
                Minimum investment: {asset.currency}{' '}
                {asset.minInvestment.toLocaleString()}
              </p>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-medium text-vestra-textMuted">
                  {asset.currency === 'USD' ? '$' : 'NGN'}
                </span>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-5 pl-20 pr-4 text-2xl font-bold text-vestra-textDark shadow-sm transition-all focus:border-vestra-accent/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vestra-accent/20 md:py-6 md:pr-6 md:text-3xl"
                />
              </div>
              {asset.isEurobond && (
                <p className="text-sm text-vestra-textMuted text-right px-2">
                  ≈ NGN {(numAmount * 1600).toLocaleString()}
                </p>
              )}
            </div>

            {asset.isEurobond ? (
              <div className="glass-card bg-white/5 p-6 rounded-2xl border-white/5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-vestra-textMuted">
                    Annual Interest ({(asset.yieldRate * 100).toFixed(1)}%)
                  </span>
                  <span className="text-green-400 font-medium">
                    + ${(numAmount * asset.yieldRate).toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-vestra-textMuted">
                    Semi-annual Payout
                  </span>
                  <span className="text-white font-medium">
                    ${((numAmount * asset.yieldRate) / 2).toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-vestra-textMuted">
                    Next Payout Date
                  </span>
                  <span className="text-white font-medium">Jul 15, 2025</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-vestra-textMuted">
                    Total Projected Return (10 Yrs)
                  </span>
                  <span className="text-white font-bold">
                    $
                    {(
                      numAmount +
                      numAmount * asset.yieldRate * 10
                    ).toLocaleString()}
                  </span>
                </div>
              </div>
            ) : (
              <div className="glass-card bg-white/5 p-6 rounded-2xl border-white/5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-vestra-textMuted">
                    Expected Yield ({(asset.yieldRate * 100).toFixed(1)}%)
                  </span>
                  <span className="text-green-400 font-medium">
                    + NGN {(numAmount * asset.yieldRate).toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-vestra-textMuted">Maturity Value</span>
                  <span className="text-white font-medium">
                    NGN {(numAmount * (1 + asset.yieldRate)).toLocaleString()}
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={handleNext}
              disabled={!isAmountValid}
              className="w-full rounded-full bg-vestra-accent py-4 text-lg font-semibold text-white transition-colors hover:bg-vestra-accentHover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-vestra-textDarkMuted"
            >
              Continue to Review
            </button>
          </motion.div>
        )
      case 1:
        return (
          <motion.div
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
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Review Investment
              </h2>
              <p className="text-vestra-textMuted">
                Confirm your vault details
              </p>
            </div>

            <div className="glass-card bg-white/5 p-5 md:p-8 rounded-3xl border-white/5 space-y-6">
              <div className="pb-6 border-b border-white/10">
                <p className="text-sm text-vestra-textMuted mb-1">Asset</p>
                <p className="text-lg md:text-xl font-semibold text-white">
                  {asset.name}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-vestra-textMuted">
                    Principal Amount
                  </span>
                  <span className="text-white font-medium">
                    {asset.currency === 'USD' ? '$' : 'NGN '}
                    {numAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="text-vestra-textMuted">Tenure</span>
                  <span className="text-white font-medium">
                    {asset.tenureLabel}
                  </span>
                </div>
                {asset.isEurobond ? (
                  <>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-vestra-textMuted">Coupon Rate</span>
                      <span className="text-green-400 font-medium">
                        {(asset.yieldRate * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-vestra-textMuted">
                        Payment Frequency
                      </span>
                      <span className="text-white font-medium">
                        Semi-annual
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-vestra-textMuted">
                        Maturity Date
                      </span>
                      <span className="text-white font-medium">
                        Jan 15, 2035
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-vestra-textMuted">
                      Expected Yield
                    </span>
                    <span className="text-green-400 font-medium">
                      {(asset.yieldRate * 100).toFixed(1)}%
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <span className="text-vestra-textMuted">
                  {asset.isEurobond
                    ? 'Total Expected Earnings'
                    : 'Total at Maturity'}
                </span>
                <span className="text-xl md:text-2xl font-bold text-white">
                  {asset.currency === 'USD' ? '$' : 'NGN '}
                  {asset.isEurobond
                    ? (
                        numAmount +
                        numAmount * asset.yieldRate * 10
                      ).toLocaleString()
                    : (numAmount * (1 + asset.yieldRate)).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-vestra-accent/10 border border-vestra-accent/20">
              <Shield className="w-5 h-5 text-vestra-accent shrink-0 mt-0.5" />
              <p className="text-sm text-vestra-textMuted leading-relaxed">
                {asset.isEurobond
                  ? 'Issued by the Federal Government of Nigeria. USD-denominated asset with fixed coupon payments.'
                  : 'By proceeding, your funds will be locked in a smart contract vault for the duration of the tenure. Early withdrawal is not permitted.'}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-vestra-accent text-white py-4 rounded-full font-semibold text-lg hover:bg-vestra-accentHover transition-colors shadow-glow"
            >
              Confirm & Deposit
            </button>
          </motion.div>
        )
      case 2:
        return (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="py-20 flex flex-col items-center justify-center space-y-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-vestra-accent/20 rounded-full blur-xl animate-pulse" />
              <Loader2 className="w-16 h-16 text-vestra-accent animate-spin relative z-10" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-semibold text-white">
                {asset.isEurobond
                  ? 'Allocating your Eurobond position...'
                  : 'Securing your Vault'}
              </h3>
              <p className="text-vestra-textMuted">
                {asset.isEurobond
                  ? 'Securing your investment...'
                  : 'Interacting with smart contracts...'}
              </p>
            </div>
          </motion.div>
        )
      case 3:
        return (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="py-12 flex flex-col items-center justify-center space-y-8 text-center"
          >
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-400" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Investment Successful
              </h3>
              <p className="text-vestra-textMuted max-w-sm mx-auto">
                {asset.isEurobond
                  ? `Your $${numAmount.toLocaleString()} Eurobond position has been secured. Next payout is Jul 15, 2025.`
                  : `Your NGN ${numAmount.toLocaleString()} has been securely vaulted in the ${asset.name}.`}
              </p>
            </div>
            <button
              onClick={() =>
                navigate(asset.isEurobond ? '/eurobond-holding' : '/dashboard')
              }
              className="mt-8 rounded-full bg-vestra-accent px-8 py-3 font-semibold text-white transition-colors hover:bg-vestra-accentHover"
            >
              View Portfolio
            </button>
          </motion.div>
        )
    }
  }
  return (
    <div className="dashboard-shell min-h-screen bg-slate-50 flex flex-col relative overflow-hidden text-vestra-textDark">

      <header className="p-5 md:p-8 relative z-10">
        <button
          onClick={() =>
            currentStep > 0 && currentStep < 2
              ? setCurrentStep((c) => c - 1)
              : navigate(-1)
          }
          className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 relative z-10">
        <div className="w-full max-w-lg">
          {/* Step Indicator */}
          <div className="flex justify-center gap-3 mb-12">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div
                  className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${i === currentStep ? 'bg-vestra-accent shadow-glow' : i < currentStep ? 'bg-green-400' : 'bg-slate-200'}`}
                />
                {i < steps.length - 1 && (
                  <div
                    className={`w-8 h-px transition-colors duration-300 ${i < currentStep ? 'bg-green-400/70' : 'bg-slate-200'}`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  )
}
