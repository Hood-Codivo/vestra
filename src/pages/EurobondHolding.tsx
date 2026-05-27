import { Link } from 'react-router-dom'
import { DashboardLayout } from '../components/DashboardLayout'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  DollarSign,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
} from 'lucide-react'
const mockEurobond = {
  assetName: 'FGN Eurobond',
  principal: '$5,000',
  currentValue: '$5,425',
  totalCouponsEarned: '$425',
  timeRemaining: '8.5 Years',
  yieldRate: '10.0%',
  startDate: 'Jan 15, 2025',
  maturityDate: 'Jan 15, 2035',
  progress: 15,
  daysLeft: 3102,
  txHash: '0x8f...3a9b',
  expectedRemaining: '$4,575',
  totalAtMaturity: '$10,000',
}
const couponSchedule = [
  {
    date: 'Jul 15, 2025',
    amount: '$250',
    status: 'Paid',
  },
  {
    date: 'Jan 15, 2026',
    amount: '$250',
    status: 'Paid',
  },
  {
    date: 'Jul 15, 2026',
    amount: '$250',
    status: 'Upcoming',
  },
  {
    date: 'Jan 15, 2027',
    amount: '$250',
    status: 'Scheduled',
  },
  {
    date: 'Jul 15, 2027',
    amount: '$250',
    status: 'Scheduled',
  },
  {
    date: 'Jan 15, 2028',
    amount: '$250',
    status: 'Scheduled',
  },
]
export function EurobondHolding() {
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
              <DollarSign className="w-4 h-4" />
              USD Denominated
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {mockEurobond.assetName}
            </h1>
          </div>

          <div className="md:text-right">
            <p className="text-sm text-vestra-textMuted mb-1 uppercase tracking-wider font-semibold">
              Current Value
            </p>
            <p className="text-3xl md:text-4xl font-bold text-gradient">
              {mockEurobond.currentValue}
            </p>
          </div>
        </div>

        {/* Overview Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-sm text-vestra-textMuted mb-2">Principal</p>
            <p className="text-xl md:text-2xl font-bold text-white">
              {mockEurobond.principal}
            </p>
          </div>
          <div className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-sm text-vestra-textMuted mb-2">
              Total Coupons Earned
            </p>
            <p className="text-xl md:text-2xl font-bold text-green-400">
              +{mockEurobond.totalCouponsEarned}
            </p>
          </div>
          <div className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-sm text-vestra-textMuted mb-2">Time Remaining</p>
            <p className="text-xl md:text-2xl font-bold text-white">
              {mockEurobond.timeRemaining}
            </p>
          </div>
        </section>

        {/* Progress Section */}
        <section className="glass-card bg-white/5 p-5 md:p-8 rounded-3xl border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-vestra-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm text-vestra-textMuted mb-1">
                  Time to Maturity
                </p>
                <p className="text-2xl font-semibold text-white">
                  {mockEurobond.daysLeft} Days Left
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-vestra-textMuted mb-1">Progress</p>
                <p className="text-2xl font-semibold text-white">
                  {mockEurobond.progress}%
                </p>
              </div>
            </div>

            <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden mb-8 border border-white/5">
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${mockEurobond.progress}%`,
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
                    {mockEurobond.startDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:justify-end sm:text-right">
                <div>
                  <p className="text-xs text-vestra-textMuted uppercase tracking-wider">
                    Maturity Date
                  </p>
                  <p className="font-medium text-white">
                    {mockEurobond.maturityDate}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-vestra-textMuted" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coupon Schedule */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card bg-white/5 p-5 md:p-8 rounded-3xl border-white/5">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white mb-1">
                  Coupon Schedule
                </h3>
                <p className="text-sm text-vestra-textMuted">
                  Semi-annual payments at {mockEurobond.yieldRate} per annum
                </p>
              </div>

              <div className="space-y-3">
                {couponSchedule.map((coupon, i) => (
                  <div
                    key={i}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-xl border transition-colors ${coupon.status === 'Paid' ? 'bg-white/5 border-white/10 border-l-4 border-l-green-400' : coupon.status === 'Upcoming' ? 'bg-vestra-accent/10 border-vestra-accent/30' : 'bg-transparent border-white/5'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${coupon.status === 'Paid' ? 'bg-green-500/20 text-green-400' : coupon.status === 'Upcoming' ? 'bg-vestra-accent/20 text-vestra-accent' : 'bg-white/5 text-vestra-textMuted'}`}
                      >
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{coupon.date}</p>
                        <p className="text-sm text-vestra-textMuted">
                          Coupon Payment
                        </p>
                      </div>
                    </div>
                    <div className="sm:text-right flex flex-col sm:items-end gap-1">
                      <p className="font-semibold text-white">
                        {coupon.amount}
                      </p>
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider ${coupon.status === 'Paid' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : coupon.status === 'Upcoming' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-white/5 text-vestra-textMuted border border-white/10'}`}
                      >
                        {coupon.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 rounded-xl border border-white/10 text-sm font-medium text-vestra-textMuted hover:text-white hover:bg-white/5 transition-colors">
                View All Payments
              </button>
            </div>
          </div>

          {/* Right Column: Earnings & Timeline */}
          <div className="space-y-8">
            {/* Earnings Summary */}
            <div className="glass-card bg-white/5 p-6 rounded-3xl border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6">
                Earnings Summary
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-sm text-vestra-textMuted">
                    Total Received
                  </span>
                  <span className="font-semibold text-green-400">
                    {mockEurobond.totalCouponsEarned}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-sm text-vestra-textMuted">
                    Expected Remaining
                  </span>
                  <span className="font-semibold text-white">
                    {mockEurobond.expectedRemaining}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-sm text-vestra-textMuted">
                    Total at Maturity
                  </span>
                  <span className="text-xl font-bold text-gradient">
                    {mockEurobond.totalAtMaturity}
                  </span>
                </div>

                <div className="mt-4 pt-4">
                  <div className="flex justify-between text-xs text-vestra-textMuted mb-2">
                    <span>Earnings Progress</span>
                    <span>8.5%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-400 rounded-full"
                      style={{
                        width: '8.5%',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="glass-card bg-white/5 p-6 rounded-3xl border-white/5">
              <h3 className="text-lg font-semibold text-white mb-6">
                Investment Timeline
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-vestra-surface text-green-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/10 bg-white/5">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-white text-sm">
                        Invested
                      </h4>
                    </div>
                    <p className="text-xs text-vestra-textMuted">
                      Jan 15, 2025
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-vestra-surface text-green-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/10 bg-white/5">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-white text-sm">
                        First Coupon
                      </h4>
                    </div>
                    <p className="text-xs text-vestra-textMuted">
                      Jul 15, 2025
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-vestra-surface text-green-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/10 bg-white/5">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-white text-sm">
                        Second Coupon
                      </h4>
                    </div>
                    <p className="text-xs text-vestra-textMuted">
                      Jan 15, 2026
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-vestra-accent/30 bg-vestra-surface text-vestra-accent shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative">
                    <div className="absolute inset-0 rounded-full bg-vestra-accent/20 animate-ping" />
                    <Clock className="w-5 h-5 relative z-10" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-vestra-accent/30 bg-vestra-accent/5">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-white text-sm">
                        Next Coupon
                      </h4>
                    </div>
                    <p className="text-xs text-vestra-textMuted">
                      Jul 15, 2026
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-vestra-surface text-vestra-textMuted shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Circle className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/10 bg-transparent">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-vestra-textMuted text-sm">
                        Maturity
                      </h4>
                    </div>
                    <p className="text-xs text-vestra-textMuted/50">
                      Jan 15, 2035
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
