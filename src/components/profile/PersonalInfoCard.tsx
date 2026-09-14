import type { AuthUser } from '../../lib/api/auth'
import { formatDate } from '../opportunities/tokenFormat'
import { humanize } from './profileFormat'

export function PersonalInfoCard({ user }: { user: AuthUser }) {
  const fields = [
    { label: 'Date of Birth', value: user.dob ? formatDate(user.dob) : '—' },
    { label: 'Gender', value: humanize(user.sex) },
    { label: 'Address', value: user.homeAddress ?? '—' },
    { label: 'City', value: user.city ?? '—' },
    { label: 'State', value: user.state ?? '—' },
    { label: 'Country', value: user.country ?? '—' },
  ]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-lg font-semibold text-vestra-textDark">Personal Information</h2>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
        {fields.map((field) => (
          <div key={field.label} className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
              {field.label}
            </p>
            <p className="mt-1 truncate font-medium text-vestra-textDark">{field.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
