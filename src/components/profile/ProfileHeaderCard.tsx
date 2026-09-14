import { BadgeCheck, Mail, Phone } from 'lucide-react'
import type { AuthUser } from '../../lib/api/auth'
import { formatDate } from '../opportunities/tokenFormat'
import { getInitials } from './profileFormat'

export function ProfileHeaderCard({ user }: { user: AuthUser }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-vestra-sidebar text-2xl font-semibold text-white">
          {getInitials(user.firstName, user.lastName)}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-newsreader text-2xl text-vestra-textDark md:text-3xl">
            {user.firstName} {user.lastName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-vestra-textDarkMuted">
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              {user.email}
              {user.isEmailVerified && <BadgeCheck className="h-3.5 w-3.5 text-vestra-teal" />}
            </span>
            {user.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                {user.phone}
                {user.isPhoneVerified && <BadgeCheck className="h-3.5 w-3.5 text-vestra-teal" />}
              </span>
            )}
          </div>
          {user.createdAt && (
            <p className="mt-2 text-xs text-vestra-textDarkMuted">
              Member since {formatDate(user.createdAt)}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
