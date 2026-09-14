import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function OpportunitiesHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl"
    >
      <h1 className="font-newsreader text-4xl leading-tight text-vestra-textDark md:text-5xl">
        Discover opportunities built for{' '}
        <span className="italic text-vestra-accent">long-term wealth.</span>
      </h1>
      <p className="mt-4 text-base text-vestra-textDarkMuted md:text-lg">
        Browse government-backed investment products designed to preserve capital and
        generate predictable, tax-efficient returns.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href="#all-investments"
          className="inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
        >
          Start Investing
          <ArrowRight className="h-4 w-4" />
        </a>
        <button
          type="button"
          className="rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
        >
          Learn How It Works
        </button>
      </div>
    </motion.div>
  )
}
