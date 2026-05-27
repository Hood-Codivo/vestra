import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { DashboardLayout } from '../components/DashboardLayout'
import { AddBankModal } from '../components/AddBankModal'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  User,
  Building2,
  Wallet,
  Shield,
  Bell,
  Plus,
  Landmark,
  LogOut,
  Key,
  Smartphone,
  Monitor,
  Mail,
  CreditCard,
  AlertTriangle,
  Tag,
} from 'lucide-react'
type TabId = 'personal' | 'banks' | 'wallet' | 'security' | 'notifications'
const tabs = [
  {
    id: 'personal',
    label: 'Personal Information',
    icon: User,
  },
  {
    id: 'banks',
    label: 'Bank Accounts',
    icon: Building2,
  },
  {
    id: 'wallet',
    label: 'Wallet',
    icon: Wallet,
  },
  {
    id: 'security',
    label: 'Security',
    icon: Shield,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
  },
] as const
// Reusable Toggle Component
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-vestra-accent focus:ring-offset-2 focus:ring-offset-vestra-bg ${checked ? 'bg-vestra-accent' : 'bg-white/10'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${checked ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  )
}
// Reusable Input Component
function InputField({
  label,
  value,
  disabled = false,
  type = 'text',
  onChange,
}: {
  label: string
  value: string
  disabled?: boolean
  type?: string
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
        {label}
      </label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-vestra-accent/50 ${disabled ? 'opacity-60 cursor-not-allowed' : 'hover:bg-white/10'}`}
      />
    </div>
  )
}
export function Settings() {
  const [activeTab, setActiveTab] = useState<TabId>('personal')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState({
    title: '',
    desc: '',
  })
  const [isAddBankModalOpen, setIsAddBankModalOpen] = useState(false)
  // Mock state for toggles
  const [toggles, setToggles] = useState({
    twoFactor: true,
    emailNotif: true,
    txAlerts: true,
    secAlerts: true,
    marketing: false,
  })
  const handleToggle = (key: keyof typeof toggles) => {
    setToggles((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }
  const handleSave = () => {
    setToastMessage({
      title: 'Settings Saved',
      desc: 'Your preferences have been updated.',
    })
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }
  const handleBankAdded = () => {
    setToastMessage({
      title: 'Bank Added',
      desc: 'Your new bank account has been successfully linked.',
    })
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }
  return (
    <DashboardLayout>
      <div className="space-y-8 md:space-y-10 pb-12">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            Settings
          </h1>
          <p className="text-vestra-textMuted text-base md:text-lg">
            Manage your account, security, and preferences.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column - Sticky */}
          <div className="w-full lg:w-72 space-y-6 lg:sticky lg:top-10">
            {/* Profile Summary Card */}
            <div className="glass-card rounded-2xl p-6 bg-card-gradient flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-vestra-accent to-blue-400 p-1 mb-4">
                <div className="w-full h-full rounded-full bg-vestra-surface flex items-center justify-center border-2 border-transparent">
                  <span className="text-2xl font-bold text-white">EB</span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">
                Emmanuel Bolarinwa
              </h3>
              <p className="text-sm text-vestra-textMuted mb-4">
                emmybola20@gmail.com
              </p>
            </div>

            {/* Navigation Card */}
            <div className="glass-card rounded-2xl p-3 bg-vestra-surface">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative ${isActive ? 'bg-white/10 text-white' : 'text-vestra-textMuted hover:bg-white/5 hover:text-white'}`}
                    >
                      <tab.icon
                        className={`w-5 h-5 ${isActive ? 'text-vestra-accent' : ''}`}
                      />
                      <span className="font-medium text-sm">{tab.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="active-settings-tab"
                          className="absolute left-0 w-1 h-8 bg-vestra-accent rounded-r-full"
                          initial={false}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                          }}
                        />
                      )}
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="flex-1 w-full min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                }}
                transition={{
                  duration: 0.2,
                }}
              className="glass-card rounded-2xl p-5 md:p-8 bg-vestra-surface"
              >
                {/* Personal Information Tab */}
                {activeTab === 'personal' && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Personal Information
                      </h2>
                      <p className="text-sm text-vestra-textMuted">
                        To update locked fields, please contact support.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.05,
                        }}
                      >
                        <InputField
                          label="Full Name"
                          value="Emmanuel Bolarinwa"
                          disabled
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.1,
                        }}
                      >
                        <InputField
                          label="Email Address"
                          value="emmybola20@gmail.com"
                          disabled
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.15,
                        }}
                      >
                        <InputField
                          label="Phone Number"
                          value="+234 801 234 5678"
                        />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.2,
                        }}
                      >
                        <InputField label="BVN" value="•••••••4521" disabled />
                      </motion.div>
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: 0.25,
                        }}
                      >
                        <InputField label="NIN" value="•••••••8834" disabled />
                      </motion.div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        onClick={handleSave}
                        className="w-full sm:w-auto bg-vestra-accent hover:bg-vestra-accentHover text-white rounded-full px-8 py-2.5 font-medium transition-colors duration-300 shadow-glow"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {/* Bank Accounts Tab */}
                {activeTab === 'banks' && (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="text-xl font-bold text-white">
                        Saved Bank Accounts
                      </h2>
                      <button
                        onClick={() => setIsAddBankModalOpen(true)}
                        className="text-sm font-medium text-vestra-accent hover:text-vestra-accentHover transition-colors flex items-center gap-1"
                      >
                        <Plus className="w-4 h-4" /> Add New
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Bank 1 */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.05,
                        }}
                        className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between gap-4 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-white">
                              Providus Bank
                            </p>
                            <p className="text-sm text-vestra-textMuted">
                              0123456789
                            </p>
                          </div>
                        </div>
                        <div className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-400/10 text-green-400 border border-green-400/20">
                          Default
                        </div>
                      </motion.div>

                      {/* Bank 2 */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.1,
                        }}
                        className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between gap-4 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-orange-600/20 flex items-center justify-center text-orange-500">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">GTBank</p>
                            <p className="text-sm text-vestra-textMuted">
                              9876543210
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* Wallet & Web3 Tab */}
                {activeTab === 'wallet' && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Wallet
                      </h2>
                      <p className="text-sm text-vestra-textMuted">
                        Manage your connected decentralized wallets.
                      </p>
                    </div>

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.05,
                      }}
                    className="bg-white/5 border border-white/10 rounded-xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                          <Wallet className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium text-white mb-0.5">
                            MetaMask Connected
                          </p>
                          <p className="text-sm text-vestra-textMuted font-mono">
                            0x1a2b...9f8e
                          </p>
                        </div>
                      </div>
                      <button className="px-4 py-2 rounded-full text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors border border-transparent hover:border-red-400/20 flex items-center gap-2 justify-center">
                        <LogOut className="w-4 h-4" /> Disconnect
                      </button>
                    </motion.div>
                  </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Security Settings
                      </h2>
                      <p className="text-sm text-vestra-textMuted">
                        Protect your account with additional security measures.
                      </p>
                    </div>

                    <div className="space-y-6">
                      {/* Password */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.05,
                        }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-lg bg-white/5 text-vestra-textMuted mt-1">
                            <Key className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">Password</p>
                            <p className="text-sm text-vestra-textMuted mt-1">
                              Last changed 3 months ago
                            </p>
                          </div>
                        </div>
                        <button className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors border border-white/10 whitespace-nowrap">
                          Change Password
                        </button>
                      </motion.div>

                      {/* 2FA */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.1,
                        }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-lg bg-white/5 text-vestra-textMuted mt-1">
                            <Smartphone className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              Two-Factor Authentication (2FA)
                            </p>
                            <p className="text-sm text-vestra-textMuted mt-1">
                              Add an extra layer of security to your account
                            </p>
                          </div>
                        </div>
                        <Toggle
                          checked={toggles.twoFactor}
                          onChange={() => handleToggle('twoFactor')}
                        />
                      </motion.div>

                      {/* Sessions */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.15,
                        }}
                      >
                        <h3 className="text-sm font-semibold tracking-wider text-vestra-textMuted uppercase mb-4">
                          Active Sessions
                        </h3>
                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-lg bg-white/5 text-vestra-accent">
                              <Monitor className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-white text-sm">
                                Mac OS • Safari
                              </p>
                              <p className="text-xs text-vestra-textMuted mt-0.5">
                                Lagos, Nigeria • Current Session
                              </p>
                            </div>
                          </div>
                          <div className="px-2 py-1 rounded text-[10px] font-medium bg-green-400/10 text-green-400 uppercase tracking-wider">
                            Active
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        Notification Preferences
                      </h2>
                      <p className="text-sm text-vestra-textMuted">
                        Choose what updates you want to receive.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.05,
                        }}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-lg bg-white/5 text-vestra-textMuted mt-0.5">
                            <Mail className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              Email Notifications
                            </p>
                            <p className="text-sm text-vestra-textMuted">
                              Receive daily summaries and reports
                            </p>
                          </div>
                        </div>
                        <Toggle
                          checked={toggles.emailNotif}
                          onChange={() => handleToggle('emailNotif')}
                        />
                      </motion.div>

                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.1,
                        }}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-lg bg-white/5 text-vestra-textMuted mt-0.5">
                            <CreditCard className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              Transaction Alerts
                            </p>
                            <p className="text-sm text-vestra-textMuted">
                              Get notified for deposits and withdrawals
                            </p>
                          </div>
                        </div>
                        <Toggle
                          checked={toggles.txAlerts}
                          onChange={() => handleToggle('txAlerts')}
                        />
                      </motion.div>

                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.15,
                        }}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-lg bg-white/5 text-vestra-textMuted mt-0.5">
                            <AlertTriangle className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              Security Alerts
                            </p>
                            <p className="text-sm text-vestra-textMuted">
                              Important notifications about your account
                              security
                            </p>
                          </div>
                        </div>
                        <Toggle
                          checked={toggles.secAlerts}
                          onChange={() => handleToggle('secAlerts')}
                        />
                      </motion.div>

                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.2,
                        }}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 rounded-lg bg-white/5 text-vestra-textMuted mt-0.5">
                            <Tag className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              Marketing Updates
                            </p>
                            <p className="text-sm text-vestra-textMuted">
                              Receive news about new vault offerings
                            </p>
                          </div>
                        </div>
                        <Toggle
                          checked={toggles.marketing}
                          onChange={() => handleToggle('marketing')}
                        />
                      </motion.div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AddBankModal
        isOpen={isAddBankModalOpen}
        onClose={() => setIsAddBankModalOpen(false)}
        onSuccess={handleBankAdded}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
              x: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
              x: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
              x: 20,
            }}
            className="fixed top-4 left-20 right-4 sm:left-auto sm:top-8 sm:right-8 z-50 glass-card rounded-xl p-4 flex items-center gap-3 bg-vestra-surface border-green-500/20"
          >
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                {toastMessage.title}
              </p>
              <p className="text-xs text-vestra-textMuted">
                {toastMessage.desc}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  )
}
