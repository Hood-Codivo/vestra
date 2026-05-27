import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Landmark, CheckCircle2, Loader2, ChevronDown } from 'lucide-react'
interface AddBankModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}
const NIGERIAN_BANKS = [
  'Access Bank',
  'Fidelity Bank',
  'First Bank of Nigeria',
  'First City Monument Bank',
  'Guaranty Trust Bank',
  'Providus Bank',
  'Stanbic IBTC Bank',
  'Standard Chartered Bank',
  'United Bank for Africa',
  'Zenith Bank',
]
export function AddBankModal({
  isOpen,
  onClose,
  onSuccess,
}: AddBankModalProps) {
  const [step, setStep] = useState(1)
  const [selectedBank, setSelectedBank] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStep(1)
      setSelectedBank('')
      setAccountNumber('')
      setIsLoading(false)
      setIsDropdownOpen(false)
    }
  }, [isOpen])
  if (!isOpen) return null
  const handleVerify = () => {
    if (!selectedBank || accountNumber.length !== 10) return
    setIsLoading(true)
    // Simulate API call to verify account name
    setTimeout(() => {
      setIsLoading(false)
      setStep(2)
    }, 1500)
  }
  const handleConfirm = () => {
    setIsLoading(true)
    // Simulate API call to save bank account
    setTimeout(() => {
      setIsLoading(false)
      setStep(3)
      // Auto close after success
      setTimeout(() => {
        onSuccess()
        onClose()
      }, 2000)
    }, 1000)
  }
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !isLoading && step !== 3) {
      onClose()
    }
  }
  return (
    <AnimatePresence>
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: 0.2,
        }}
        onClick={handleBackdropClick}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
          }}
          transition={{
            duration: 0.2,
          }}
          className="relative w-full max-w-md glass-card rounded-2xl bg-vestra-surface p-5 sm:p-8 shadow-2xl my-auto"
        >
          {/* Close Button */}
          {step !== 3 && !isLoading && (
            <button
              onClick={onClose}
              className="absolute right-6 top-6 text-vestra-textMuted hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <AnimatePresence mode="wait">
            {/* Step 1: Enter Details */}
            {step === 1 && (
              <motion.div
                key="step1"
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
                className="space-y-6"
              >
                <div className="text-center mb-6 sm:mb-8">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 text-vestra-accent">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    Add Bank Account
                  </h2>
                  <p className="text-sm text-vestra-textMuted">
                    Link a bank account for withdrawals
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Bank Selection */}
                  <div className="space-y-2 relative">
                    <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
                      Select Bank
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-left text-white transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-vestra-accent/50 hover:bg-white/10 flex items-center justify-between"
                      >
                        <span
                          className={
                            selectedBank
                              ? 'text-white'
                              : 'text-vestra-textMuted'
                          }
                        >
                          {selectedBank || 'Choose a bank...'}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-vestra-textMuted transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            initial={{
                              opacity: 0,
                              y: -10,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              y: -10,
                            }}
                            className="absolute top-full left-0 right-0 mt-2 max-h-60 overflow-y-auto bg-[#1A1A24] border border-white/10 rounded-xl shadow-xl z-10 custom-scrollbar"
                          >
                            {NIGERIAN_BANKS.map((bank) => (
                              <button
                                key={bank}
                                type="button"
                                onClick={() => {
                                  setSelectedBank(bank)
                                  setIsDropdownOpen(false)
                                }}
                                className="w-full text-left px-4 py-3 text-sm text-white hover:bg-white/5 transition-colors"
                              >
                                {bank}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Account Number */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={accountNumber}
                      onChange={(e) =>
                        setAccountNumber(
                          e.target.value.replace(/\D/g, '').slice(0, 10),
                        )
                      }
                      placeholder="0123456789"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-vestra-accent/50 hover:bg-white/10"
                    />
                  </div>
                </div>

                <button
                  onClick={handleVerify}
                  disabled={
                    !selectedBank || accountNumber.length !== 10 || isLoading
                  }
                  className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow mt-8 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    'Verify Account'
                  )}
                </button>
              </motion.div>
            )}

            {/* Step 2: Confirm Details */}
            {step === 2 && (
              <motion.div
                key="step2"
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
                className="space-y-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">
                  Account Verified
                </h2>
                <p className="text-sm text-vestra-textMuted mb-8">
                  Please confirm the account details below match your name.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 text-left space-y-4">
                  <div>
                    <p className="text-xs text-vestra-textMuted uppercase tracking-wider mb-1">
                      Account Name
                    </p>
                    <p className="font-medium text-white text-lg">
                      ADEWALE OKONKWO
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-xs text-vestra-textMuted uppercase tracking-wider mb-1">
                        Bank
                      </p>
                      <p className="font-medium text-white">{selectedBank}</p>
                    </div>
                    <div>
                      <p className="text-xs text-vestra-textMuted uppercase tracking-wider mb-1">
                        Account No.
                      </p>
                      <p className="font-medium text-white">{accountNumber}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    onClick={() => setStep(1)}
                    disabled={isLoading}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-full px-6 py-3 font-medium transition-colors duration-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={isLoading}
                    className="flex-1 bg-vestra-accent hover:bg-vestra-accentHover text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      'Save Account'
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="py-8 flex flex-col items-center justify-center text-center"
              >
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
                    damping: 20,
                  }}
                  className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </motion.div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Bank Added Successfully
                </h2>
                <p className="text-sm text-vestra-textMuted">
                  You can now use this account for withdrawals.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
