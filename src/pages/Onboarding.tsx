import { useEffect, useState, useRef } from 'react'
import type { ChangeEvent, DragEvent, KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  CheckCircle2,
  Clock,
  Shield,
  FileCheck,
  UploadCloud,
  FileText,
  X,
  Lock,
} from 'lucide-react'
import { Logo } from '../components/Logo'
// Reusable Input Component
function InputField({
  label,
  value,
  type = 'text',
  placeholder,
  onChange,
  error,
  helperText,
  maxLength,
}: {
  label: string
  value: string
  type?: string
  placeholder?: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  error?: string
  helperText?: string
  maxLength?: number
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
        maxLength={maxLength}
        className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white transition-all duration-300 focus:outline-none focus:ring-1 ${error ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-vestra-accent/50 hover:bg-white/10'}`}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-vestra-textMuted">{helperText}</p>
      )}
    </div>
  )
}
export function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  // Step 1 State
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  // Step 2 State
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])
  const [countdown, setCountdown] = useState(60)
  // Step 4 & 5 State
  const [nin, setNin] = useState('')
  const [ninError, setNinError] = useState('')
  const [bvn, setBvn] = useState('')
  const [bvnError, setBvnError] = useState('')
  // Step 6 State
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  // Password Validation
  const hasMinLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const isPasswordValid =
    hasMinLength &&
    hasUppercase &&
    hasNumber &&
    password === confirmPassword &&
    password !== ''
  // Step 2 Timer
  useEffect(() => {
    if (step === 2 && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [step, countdown])
  // Step 7 Auto-advance
  useEffect(() => {
    if (step === 7) {
      const timer = setTimeout(() => setStep(8), 3000)
      return () => clearTimeout(timer)
    }
  }, [step])
  const handleNext = () => {
    if (step === 4) {
      if (nin.length !== 11) {
        setNinError('Please enter a valid 11-digit NIN')
        return
      }
      setNinError('')
    }
    if (step === 5) {
      if (bvn.length !== 11) {
        setBvnError('Please enter a valid 11-digit BVN')
        return
      }
      setBvnError('')
    }
    setStep((prev) => Math.min(prev + 1, 8))
  }
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1)
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }
  const handleOtpKeyDown = (
    index: number,
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }
  // File Upload Handlers
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }
  const handleDragLeave = () => {
    setIsDragging(false)
  }
  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    handleFile(droppedFile)
  }
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }
  const handleFile = (selectedFile: File) => {
    if (selectedFile.size > 5 * 1024 * 1024) {
      alert('File too large. Max 5MB.')
      return
    }
    setFile(selectedFile)
    // Simulate upload progress
    setUploadProgress(0)
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 100)
  }
  const removeFile = () => {
    setFile(null)
    setUploadProgress(0)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }
  const variants = {
    initial: {
      opacity: 0,
      x: 20,
    },
    animate: {
      opacity: 1,
      x: 0,
    },
    exit: {
      opacity: 0,
      x: -20,
    },
  }
  return (
    <div className="min-h-screen bg-vestra-bg text-vestra-text flex flex-col items-center justify-center relative overflow-hidden p-6">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-glow-purple opacity-40 pointer-events-none" />

      <div className="w-full max-w-md relative z-10 flex flex-col items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <Logo size={32} />
          <span className="text-xl font-bold tracking-widest">VESTRA</span>
        </div>

        {/* Progress Indicator */}
        {step < 7 && (
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${i <= step ? 'bg-vestra-accent' : 'bg-white/10'}`}
              />
            ))}
          </div>
        )}

        {/* Main Content Area */}
        <div className="w-full relative">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="glass-card rounded-2xl p-8 w-full"
              >
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    Create your account
                  </h1>
                  <p className="text-vestra-textMuted text-sm">
                    Start your journey with VESTRA
                  </p>
                </div>

                <div className="space-y-5">
                  <InputField
                    label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />

                  <div className="space-y-2 relative">
                    <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-vestra-accent/50 hover:bg-white/10 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-vestra-textMuted hover:text-white transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-vestra-textMuted uppercase">
                      Confirm Password
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-vestra-accent/50 hover:bg-white/10"
                    />
                  </div>

                  {/* Password Requirements */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-xs">
                      <CheckCircle2
                        className={`w-4 h-4 ${hasMinLength ? 'text-green-400' : 'text-vestra-textMuted/50'}`}
                      />
                      <span
                        className={
                          hasMinLength ? 'text-white' : 'text-vestra-textMuted'
                        }
                      >
                        8+ characters
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <CheckCircle2
                        className={`w-4 h-4 ${hasUppercase ? 'text-green-400' : 'text-vestra-textMuted/50'}`}
                      />
                      <span
                        className={
                          hasUppercase ? 'text-white' : 'text-vestra-textMuted'
                        }
                      >
                        1 uppercase letter
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <CheckCircle2
                        className={`w-4 h-4 ${hasNumber ? 'text-green-400' : 'text-vestra-textMuted/50'}`}
                      />
                      <span
                        className={
                          hasNumber ? 'text-white' : 'text-vestra-textMuted'
                        }
                      >
                        1 number
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    disabled={!isPasswordValid || !email}
                    className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow mt-6"
                  >
                    Create Account
                  </button>

                  <p className="text-center text-sm text-vestra-textMuted mt-4">
                    Already have an account?{' '}
                    <button
                      onClick={() => navigate('/login')}
                      className="text-vestra-accent hover:text-vestra-accentHover font-medium"
                    >
                      Sign in
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="glass-card rounded-2xl p-8 w-full"
              >
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    Verify your email
                  </h1>
                  <p className="text-vestra-textMuted text-sm mb-4">
                    We sent a 6-digit code to
                  </p>
                  <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium">
                    {email || 'name@example.com'}
                  </div>
                </div>

                <div className="flex justify-between gap-2 mb-8">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpRefs.current[index] = el
                      }}
                      type="text"
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="w-12 h-14 bg-white/5 border border-white/10 rounded-xl text-center text-xl text-white font-medium transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-vestra-accent/50 hover:bg-white/10"
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  disabled={otp.some((d) => d === '')}
                  className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow mb-6"
                >
                  Verify Email
                </button>

                <div className="text-center text-sm">
                  {countdown > 0 ? (
                    <span className="text-vestra-textMuted">
                      Resend code in {countdown}s
                    </span>
                  ) : (
                    <button
                      onClick={() => setCountdown(60)}
                      className="text-vestra-accent hover:text-vestra-accentHover font-medium"
                    >
                      Resend code
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="glass-card rounded-2xl p-8 w-full"
              >
                <div className="text-center mb-10">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vestra-accent to-blue-400 p-1 mx-auto mb-6">
                    <div className="w-full h-full rounded-full bg-vestra-surface flex items-center justify-center">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    Verify your identity
                  </h1>
                  <p className="text-vestra-textMuted text-sm">
                    To unlock investment features, we need to confirm your
                    identity.
                  </p>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-vestra-accent">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm">
                      Takes less than 2 minutes
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-green-400">
                      <Shield className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm">
                      Secure and encrypted
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-400">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm">
                      Required by regulation
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full bg-vestra-accent hover:bg-vestra-accentHover text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow"
                >
                  Start Verification
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="glass-card rounded-2xl p-8 w-full"
              >
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    National Identity Number
                  </h1>
                  <p className="text-vestra-textMuted text-sm">
                    Enter your 11-digit NIN
                  </p>
                </div>

                <div className="space-y-6">
                  <InputField
                    label="NIN"
                    value={nin}
                    onChange={(e) => setNin(e.target.value.replace(/\D/g, ''))}
                    placeholder="00000000000"
                    maxLength={11}
                    error={ninError}
                    helperText="Your NIN is used to verify your identity"
                  />

                  <button
                    onClick={handleNext}
                    disabled={nin.length < 11}
                    className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="glass-card rounded-2xl p-8 w-full"
              >
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    Bank Verification Number
                  </h1>
                  <p className="text-vestra-textMuted text-sm">
                    Enter your 11-digit BVN
                  </p>
                </div>

                <div className="space-y-6">
                  <InputField
                    label="BVN"
                    value={bvn}
                    onChange={(e) => setBvn(e.target.value.replace(/\D/g, ''))}
                    placeholder="00000000000"
                    maxLength={11}
                    error={bvnError}
                    helperText="Used to verify your banking identity"
                  />

                  <button
                    onClick={handleNext}
                    disabled={bvn.length < 11}
                    className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step6"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="glass-card rounded-2xl p-8 w-full"
              >
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    Upload NIN Slip
                  </h1>
                  <p className="text-vestra-textMuted text-sm">
                    Upload a clear photo or scan of your NIN slip
                  </p>
                </div>

                <div className="space-y-6">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                  />

                  {!file ? (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${isDragging ? 'border-vestra-accent bg-vestra-accent/5' : 'border-white/20 hover:border-white/40 hover:bg-white/5'}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 text-vestra-textMuted">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      <p className="font-medium text-white mb-1">
                        Drag and drop or click to upload
                      </p>
                      <p className="text-xs text-vestra-textMuted">
                        JPG, PNG, PDF • Max 5MB
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-vestra-accent/20 flex items-center justify-center text-vestra-accent">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="overflow-hidden">
                            <p className="font-medium text-sm text-white truncate max-w-[180px]">
                              {file.name}
                            </p>
                            <p className="text-xs text-vestra-textMuted">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={removeFile}
                          className="p-2 text-vestra-textMuted hover:text-red-400 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{
                            width: 0,
                          }}
                          animate={{
                            width: `${uploadProgress}%`,
                          }}
                          className="h-full bg-vestra-accent rounded-full"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleNext}
                    disabled={!file || uploadProgress < 100}
                    className="w-full bg-vestra-accent hover:bg-vestra-accentHover disabled:bg-white/10 disabled:text-vestra-textMuted text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div
                key="step7"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="w-full py-12 flex flex-col items-center justify-center text-center"
              >
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 border-4 border-vestra-accent border-t-transparent rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-vestra-accent">
                    <Shield className="w-8 h-8" />
                  </div>
                </div>

                <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                  Verifying your identity…
                </h1>
                <p className="text-vestra-textMuted text-sm mb-8">
                  This may take a few seconds
                </p>

                <div className="flex items-center gap-2 text-xs text-vestra-textMuted bg-white/5 px-4 py-2 rounded-full">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Your information is securely encrypted</span>
                </div>
              </motion.div>
            )}

            {step === 8 && (
              <motion.div
                key="step8"
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 0.3,
                }}
                className="w-full py-8 flex flex-col items-center justify-center text-center"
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
                    delay: 0.1,
                  }}
                  className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-8"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-400" />
                </motion.div>

                <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">
                  KYC Submitted Successfully
                </h1>
                <p className="text-vestra-textMuted text-base mb-8 max-w-xs mx-auto">
                  We are verifying your details we'd reach out to you once
                  completed
                </p>

                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full max-w-xs bg-vestra-accent hover:bg-vestra-accentHover text-white rounded-full px-6 py-3 font-medium transition-colors duration-300 shadow-glow"
                >
                  Go to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Trust Footer */}
        {step < 7 && (
          <div className="mt-8 flex items-center gap-2 text-xs text-vestra-textMuted">
            <Lock className="w-3.5 h-3.5" />
            <span>Your data is encrypted and securely handled</span>
          </div>
        )}
      </div>
    </div>
  )
}
