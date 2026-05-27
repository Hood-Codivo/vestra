import { DashboardLayout } from '../components/DashboardLayout'
import { AssetCard } from '../components/AssetCard'
import { motion } from 'framer-motion'
const allAssets = [
  {
    id: 'ntb',
    name: 'Nigerian Treasury Bills',
    description:
      'Short-term discount instruments issued by the CBN on behalf of the Federal Government. Capital protected with guaranteed returns.',
    yieldRange: '10.5% - 16.0%',
    duration: '364 Days',
  },
  {
    id: 'fgn-bond',
    name: 'FGN Bond',
    description:
      'Long-term Federal Government bond with semi-annual coupon payments and sovereign backing.',
    yieldRange: '15.5% - 18.5%',
    duration: '10 Years',
  },
  {
    id: 'fgn-savings-bond',
    name: 'FGN Savings Bond',
    description:
      'Retail savings instrument designed for everyday investors with quarterly interest payments.',
    yieldRange: '11.0% - 13.5%',
    duration: '3 Years',
  },
  {
    id: 'eurobond',
    name: 'FGN Eurobond',
    description:
      'Dollar-denominated sovereign bond issued in international capital markets by the Federal Government.',
    yieldRange: '8.5% - 10.0%',
    duration: '10 Years',
  },
]
export function Assets() {
  return (
    <DashboardLayout>
      <div className="space-y-10 md:space-y-12 pb-12">
        <div className="max-w-3xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-vestra-textMuted mb-6">
              Primary Market
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Sovereign Yield <br />
              <span className="text-gradient">Redefined</span>
            </h1>
            <p className="text-base md:text-xl text-vestra-textMuted leading-relaxed">
              Convert fiat into risk-isolated sovereign Treasury Bills through
              smart-contract digital vaults without compromising custody.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allAssets.map((asset, i) => (
            <motion.div
              key={asset.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: i * 0.1 + 0.2,
              }}
            >
              <AssetCard {...asset} />
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
