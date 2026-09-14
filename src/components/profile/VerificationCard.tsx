import { Award, Check, Clock, X } from 'lucide-react'
import type { AuthUser } from '../../lib/api/auth'
import {
  humanize,
  normalizeVerification,
  verificationLabels,
  verificationStyles,
} from './profileFormat'

function VerificationRow({ label, value }: { label: string; value: string | boolean }) {
  const state = normalizeVerification(value)
  const Icon = state === 'approved' ? Check : state === 'rejected' ? X : Clock

  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span className="text-sm text-vestra-textDark">{label}</span>
      <span
        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${verificationStyles[state]}`}
      >
        <Icon className="h-3 w-3" />
        {verificationLabels[state]}
      </span>
    </div>
  )
}

export function VerificationCard({ user }: { user: AuthUser }) {
  const kyc = user.getEquityProfile?.kyc

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-vestra-textDark">Investor Status</h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-vestra-textDark">
          {humanize(user.status)}
        </span>
      </div>

      {kyc?.accredited && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-vestra-accent/30 bg-vestra-accent/5 px-4 py-3.5">
          <Award className="h-5 w-5 shrink-0 text-vestra-accent" />
          <div>
            <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
              Accreditation
            </p>
            <p className="font-medium text-vestra-textDark">{kyc.accredited}</p>
          </div>
        </div>
      )}

      <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
        <VerificationRow label="Identity Document" value={kyc?.identityDocument ?? 'pending'} />
        <VerificationRow label="Selfie Verification" value={kyc?.selfie ?? 'pending'} />
        <VerificationRow label="Address Verification" value={kyc?.address ?? 'pending'} />
        <VerificationRow label="Bank Account Linked" value={kyc?.bank ?? false} />
        <VerificationRow label="Terms Accepted" value={kyc?.terms ?? false} />
      </div>

      <div className="mt-4 flex justify-between text-xs text-vestra-textDarkMuted">
        <span>KYC Status</span>
        <span className="font-medium text-vestra-textDark">{humanize(user.kycStatus)}</span>
      </div>
    </div>
  )
}
