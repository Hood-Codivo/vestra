import { AnimatePresence, motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { opportunities, opportunityBadgeStyles, type Opportunity } from '../../data/opportunities'

interface AddToWatchlistModalProps {
  isOpen: boolean
  watchedDetailsIds: string[]
  onClose: () => void
  onAdd: (opportunity: Opportunity) => void
}

export function AddToWatchlistModal({
  isOpen,
  watchedDetailsIds,
  onClose,
  onAdd,
}: AddToWatchlistModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.15 }}
            className="relative flex max-h-[80vh] w-full max-w-lg flex-col rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-slate-100 p-6">
              <div>
                <h2 className="text-lg font-semibold text-vestra-textDark">Add to Watchlist</h2>
                <p className="mt-1 text-sm text-vestra-textDarkMuted">
                  Track more investment opportunities and set yield alerts.
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              {opportunities.map((opportunity) => {
                const isWatched = watchedDetailsIds.includes(opportunity.detailsId)
                return (
                  <div
                    key={opportunity.id}
                    className="flex items-center justify-between gap-4 rounded-xl p-3 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${opportunityBadgeStyles[opportunity.badge]}`}
                        >
                          {opportunity.badge}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm font-medium text-vestra-textDark">
                        {opportunity.name}
                      </p>
                      <p className="text-xs text-vestra-textDarkMuted">
                        {opportunity.annualYield}% yield · {opportunity.duration}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isWatched}
                      onClick={() => onAdd(opportunity)}
                      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                        isWatched
                          ? 'cursor-not-allowed bg-slate-100 text-vestra-textDarkMuted'
                          : 'bg-vestra-sidebar text-white hover:bg-vestra-sidebarDeep'
                      }`}
                    >
                      {isWatched ? (
                        'Added'
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
