import { Check, Clock, ShieldQuestion, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useKycStatus } from '../../hooks/useKycStatus'
import { KYC_STATUS } from '../../lib/api/kyc'
import { formatDate } from '../opportunities/tokenFormat'
import { verificationLabels, verificationStyles, type VerificationState } from './profileFormat'

const STATE_BY_KYC_STATUS: Record<string, VerificationState> = {
  [KYC_STATUS.APPROVED]: 'approved',
  [KYC_STATUS.PENDING]: 'pending',
  [KYC_STATUS.REJECTED]: 'rejected',
  [KYC_STATUS.NOT_STARTED]: 'unknown',
}

const STATE_ICON = {
  approved: Check,
  pending: Clock,
  rejected: X,
  unknown: ShieldQuestion,
} as const

export function KycStatusCard() {
  const { isAuthenticated } = useAuth()
  const { data, isLoading } = useKycStatus(isAuthenticated)

  const kycStatus = data?.data.kycStatus ?? KYC_STATUS.NOT_STARTED
  const kycSubmittedAt = data?.data.kycSubmittedAt
  const state = STATE_BY_KYC_STATUS[kycStatus] ?? 'unknown'
  const Icon = STATE_ICON[state]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-vestra-textDark">Identity Verification</h2>
        {!isLoading && (
          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${verificationStyles[state]}`}
          >
            <Icon className="h-3 w-3" />
            {kycStatus === KYC_STATUS.NOT_STARTED ? 'Not Started' : verificationLabels[state]}
          </span>
        )}
      </div>

      <p className="mt-2 text-sm text-vestra-textDarkMuted">
        {kycStatus === KYC_STATUS.APPROVED &&
          'Your identity has been verified. You have full access to Vestra.'}
        {kycStatus === KYC_STATUS.PENDING &&
          'Your BVN and NIN are under review. This usually takes a short while.'}
        {kycStatus === KYC_STATUS.REJECTED &&
          'Your identity verification was unsuccessful. Please try again from your dashboard.'}
        {kycStatus === KYC_STATUS.NOT_STARTED &&
          "You haven't started identity verification yet."}
      </p>

      {kycSubmittedAt && (
        <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-xs text-vestra-textDarkMuted">
          <span>Submitted</span>
          <span className="font-medium text-vestra-textDark">{formatDate(kycSubmittedAt)}</span>
        </div>
      )}
    </div>
  )
}
