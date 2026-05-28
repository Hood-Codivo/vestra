import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, Loader2 } from 'lucide-react'
import { Logo } from '../components/Logo'
function InputField({
  label,
  value,
  type = 'text',
  placeholder,
  onChange,
  error,
}: {
  label: string
  value: string
  type?: string
  placeholder?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-vestra-textDark shadow-sm transition-all duration-300 placeholder:text-vestra-textDarkMuted focus:bg-white focus:outline-none focus:ring-2 ${error ? 'border-red-500/50 focus:ring-red-500/20' : 'border-slate-200 focus:border-vestra-accent/60 focus:ring-vestra-accent/20 hover:border-slate-300 hover:bg-white'}`}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }
    setError('')
    setIsLoading(true)
    // Simulate authentication delay
    setTimeout(() => {
      setIsLoading(false)
      navigate('/dashboard')
    }, 1200)
  }
  return (
    <div className="dashboard-shell min-h-screen bg-slate-50 text-vestra-textDark flex flex-col items-center justify-center relative overflow-hidden p-6">
      <div className="w-full max-w-md relative z-10 flex flex-col items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <Logo size={32} inverted={false} />
          <span className="text-xl font-bold tracking-widest">VESTRA</span>
        </div>

        {/* Main Content */}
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
            duration: 0.3,
          }}
          className="w-full"
        >
          <div className="glass-card rounded-2xl p-8 w-full">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                Welcome back
              </h1>
              <p className="text-vestra-textMuted text-sm">
                Sign in to your VESTRA account
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <InputField
                label="Email Address"
                value={email}
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
              />

              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-vestra-textDark shadow-sm transition-all duration-300 focus:border-vestra-accent/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vestra-accent/20 hover:border-slate-300 hover:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-vestra-textMuted hover:text-vestra-textDark transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded border-2 transition-all duration-300 ${rememberMe ? 'bg-vestra-accent border-vestra-accent' : 'border-slate-300 bg-white group-hover:border-vestra-accent/50'}`}
                    >
                      {rememberMe && (
                        <motion.svg
                          initial={{
                            scale: 0,
                          }}
                          animate={{
                            scale: 1,
                          }}
                          className="w-full h-full text-white"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </motion.svg>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-vestra-textMuted group-hover:text-vestra-textDark transition-colors">
                    Remember me
                  </span>
                </label>

                <button
                  type="button"
                  className="text-sm text-vestra-accent hover:text-vestra-accentHover font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={!email || !password || isLoading}
                className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow mt-6 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  'Sign in'
                )}
              </button>

              <p className="text-center text-sm text-vestra-textMuted mt-4">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/onboarding')}
                  className="text-vestra-accent hover:text-vestra-accentHover font-medium"
                >
                  Sign up
                </button>
              </p>
            </form>
          </div>
        </motion.div>

        {/* Trust Footer */}
        <div className="mt-8 flex items-center gap-2 text-xs text-vestra-textMuted">
          <Lock className="w-3.5 h-3.5" />
          <span>Your data is encrypted and securely handled</span>
        </div>
      </div>
    </div>
  )
}
