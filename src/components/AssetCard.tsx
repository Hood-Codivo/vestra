import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
interface AssetCardProps {
  id: string
  name: string
  description: string
  yieldRange: string
  duration: string
  isLight?: boolean
}
export function AssetCard({
  id,
  name,
  description,
  yieldRange,
  duration,
  isLight = false,
}: AssetCardProps) {
  const baseClasses = isLight
    ? 'glass-card-light bg-card-gradient-light'
    : 'glass-card bg-vestra-surface border-white/5'
  const textClasses = isLight ? 'text-vestra-textDark' : 'text-white'
  const mutedClasses = isLight
    ? 'text-vestra-textDarkMuted'
    : 'text-vestra-textMuted'
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      className={`rounded-2xl p-5 md:p-8 relative group transition-all duration-300 ${baseClasses}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className={`text-xl font-bold mb-2 ${textClasses}`}>{name}</h3>
          <p className={`text-sm leading-relaxed ${mutedClasses}`}>
            {description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-wider mb-1 ${mutedClasses}`}
          >
            Est. Yield
          </p>
          <p className={`text-lg font-semibold ${textClasses}`}>{yieldRange}</p>
        </div>
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-wider mb-1 ${mutedClasses}`}
          >
            Max Duration
          </p>
          <p className={`text-lg font-semibold ${textClasses}`}>{duration}</p>
        </div>
      </div>

      <Link
        to={`/assets/${id}`}
        className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full font-medium transition-all duration-300 ${isLight ? 'bg-vestra-textDark text-white hover:bg-vestra-textDark/90' : 'bg-white text-vestra-bg hover:bg-gray-200'}`}
      >
        Explore Asset
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  )
}
