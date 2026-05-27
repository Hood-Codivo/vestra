import { DashboardLayout } from '../components/DashboardLayout'
import { StatCard } from '../components/StatCard'
import { VaultCard } from '../components/VaultCard'
import { motion } from 'framer-motion'
const mockVaults = [
  {
    id: 'v1',
    assetName: 'Nigerian Treasury Bills',
    amount: 'NGN 2.4M',
    yieldRate: '14.5%',
    status: 'Frozen' as const,
    progress: 45,
    daysLeft: 182,
  },
  {
    id: 'v2',
    assetName: 'FGN Savings Bond',
    amount: 'NGN 5.0M',
    yieldRate: '16.2%',
    status: 'Active' as const,
    progress: 15,
    daysLeft: 730,
  },
]
// const suggestedAssets = [
//   {
//     id: 'ntb',
//     name: 'Nigerian Treasury Bills',
//     description:
//       'Short-term discount instruments issued by the CBN with guaranteed returns.',
//     yieldRange: '10.5% - 16.0%',
//     duration: '364 Days',
//   },
// ]
export function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-10 md:space-y-16 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
              Portfolio Overview
            </h1>
            <p className="text-vestra-textMuted text-base md:text-lg">
              Welcome back. Your sovereign assets are performing well.
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-vestra-textMuted mb-1">
              Total Portfolio Value
            </p>
            <p className="text-2xl md:text-3xl font-bold text-gradient">
              NGN 7.4M
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Invested" value="NGN 7.4M" />
          <StatCard
            label="Total Yield Earned"
            value="NGN 345K"
            trend="+4.2%"
            trendUp={true}
          />
          <StatCard label="Active Investments" value="2" />
        </div>

        {/* Active Investments */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-white">
              Active Investments
            </h2>
            <button
              onClick={() => (window.location.href = '/portfolio')}
              className="text-sm font-medium text-vestra-accent hover:text-vestra-accentHover transition-colors"
            >
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockVaults.map((vault, i) => (
              <motion.div
                key={vault.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: i * 0.1,
                }}
              >
                <VaultCard {...vault} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
