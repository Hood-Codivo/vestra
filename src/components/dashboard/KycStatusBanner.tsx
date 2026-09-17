import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useKycStatus } from "../../hooks/useKycStatus";
import { KYC_STATUS, type KycStatus } from "../../lib/api/kyc";

function approvedSeenKey(userId: string) {
  return `vestra_kyc_approved_seen_${userId}`;
}

const CONTENT: Record<
  KycStatus,
  {
    icon: typeof AlertTriangle;
    message: string;
    action?: string;
    className: string;
  }
> = {
  [KYC_STATUS.NOT_STARTED]: {
    icon: ShieldAlert,
    message:
      "Verify your identity to unlock full access to your Vestra account.",
    action: "Complete KYC",
    className: "bg-[#C8A96A] text-vestra-textDark border-[#A9873F]",
  },
  [KYC_STATUS.PENDING]: {
    icon: Clock,
    message:
      "Your identity verification is under review. This usually takes a short while.",
    className: "bg-blue-50 text-blue-900 border-blue-100",
  },
  [KYC_STATUS.REJECTED]: {
    icon: AlertTriangle,
    message: "Your identity verification was unsuccessful. Please try again.",
    action: "Try Again",
    className: "bg-red-50 text-red-700 border-red-100",
  },
  [KYC_STATUS.APPROVED]: {
    icon: CheckCircle2,
    message:
      "Your identity has been verified. You now have full access to Vestra.",
    className: "bg-vestra-teal/10 text-vestra-teal border-vestra-teal/20",
  },
};

interface KycStatusBannerProps {
  onOpenKyc: () => void;
}

export function KycStatusBanner({ onOpenKyc }: KycStatusBannerProps) {
  const { user, isAuthenticated } = useAuth();
  const { data } = useKycStatus(isAuthenticated);
  const [approvedAlreadySeen, setApprovedAlreadySeen] = useState(true);

  const status = data?.data.kycStatus;

  useEffect(() => {
    if (!user?._id || status !== KYC_STATUS.APPROVED) return;
    const key = approvedSeenKey(user._id);
    const seen = localStorage.getItem(key) === "true";
    setApprovedAlreadySeen(seen);
    if (!seen) localStorage.setItem(key, "true");
  }, [status, user?._id]);

  if (!status) return null;
  if (status === KYC_STATUS.APPROVED && approvedAlreadySeen) return null;

  const { icon: Icon, message, action, className } = CONTENT[status];

  return (
    <div
      className={`sticky top-0 z-30 border-4 px-4 py-3 sm:px-6 md:px-10 ${className}`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-sm font-medium">
          <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
          {message}
        </div>
        {action && (
          <button
            type="button"
            onClick={onOpenKyc}
            className="flex items-center gap-2 rounded-full bg-vestra-sidebar px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
          >
            {action}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
