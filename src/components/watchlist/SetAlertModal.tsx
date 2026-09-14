import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, X } from 'lucide-react'

interface SetAlertModalProps {
  isOpen: boolean
  itemName: string
  currentRate?: number
  onClose: () => void
  onSave: (rate: number) => void
}

export function SetAlertModal({ isOpen, itemName, currentRate, onClose, onSave }: SetAlertModalProps) {
  const [value, setValue] = useState(currentRate ? String(currentRate) : '')

  useEffect(() => {
    if (isOpen) setValue(currentRate ? String(currentRate) : '')
  }, [isOpen, currentRate])

  const parsed = Number(value)
  const isValid = value.trim() !== '' && Number.isFinite(parsed) && parsed > 0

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
            className="relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-vestra-accent/10 text-vestra-accent">
              <Bell className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-vestra-textDark">
              {currentRate ? 'Edit Yield Alert' : 'Set Yield Alert'}
            </h2>
            <p className="mt-1 text-sm text-vestra-textDarkMuted">
              Get notified when {itemName} reaches your target yield.
            </p>

            <label className="mt-5 block">
              <span className="text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
                Alert threshold (% p.a.)
              </span>
              <input
                type="number"
                step="0.1"
                min="0"
                autoFocus
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="e.g. 19"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
              />
            </label>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full border border-slate-200 py-2.5 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!isValid}
                onClick={() => isValid && onSave(parsed)}
                className="flex-1 rounded-full bg-vestra-sidebar py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save Alert
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
