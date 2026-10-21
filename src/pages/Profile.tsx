import { Loader2, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/DashboardLayout'
import { LogoutConfirmModal } from '../components/LogoutConfirmModal'
import { KycStatusCard } from '../components/profile/KycStatusCard'
import { PersonalInfoCard } from '../components/profile/PersonalInfoCard'
import { ProfileHeaderCard } from '../components/profile/ProfileHeaderCard'
import { WalletCard } from '../components/profile/WalletCard'
import { useAuth } from '../context/AuthContext'

export function Profile() {
  const { user, isLoading, logout } = useAuth()
  const navigate = useNavigate()
  const [isLogoutOpen, setIsLogoutOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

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
          <KycStatusCard />
          <PersonalInfoCard user={user} />
          <button
            type="button"
            onClick={() => setIsLogoutOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 py-4 text-base font-semibold text-white transition-colors hover:bg-red-700"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      )}

      <LogoutConfirmModal
        isOpen={isLogoutOpen}
        onConfirm={handleLogout}
        onCancel={() => setIsLogoutOpen(false)}
      />
    </DashboardLayout>
  )
}
