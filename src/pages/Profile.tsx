import { Loader2 } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
import { PersonalInfoCard } from '../components/profile/PersonalInfoCard'
import { ProfileHeaderCard } from '../components/profile/ProfileHeaderCard'
import { VerificationCard } from '../components/profile/VerificationCard'
import { WalletCard } from '../components/profile/WalletCard'
import { useAuth } from '../context/AuthContext'

export function Profile() {
  const { user, isLoading } = useAuth()

  return (
    <DashboardLayout title="Profile" subtitle="Your account and investor details">
      {isLoading || !user ? (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-vestra-textDarkMuted" />
        </div>
      ) : (
        <div className="max-w-3xl space-y-6 pb-16">
          <ProfileHeaderCard user={user} />
          <WalletCard memberId={user.getEquityMemberId} />
          <VerificationCard user={user} />
          <PersonalInfoCard user={user} />
        </div>
      )}
    </DashboardLayout>
  )
}
