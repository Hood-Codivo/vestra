import {
  Download,
  Layers,
  PieChart,
  Plus,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { WITHDRAWALS_ENABLED, WITHDRAWALS_UNAVAILABLE_MESSAGE } from "../../lib/features";

interface QuickAction {
  id: string;
  label: string;
  icon: LucideIcon;
  to: string;
  disabled?: boolean;
}

const quickActions: QuickAction[] = [
  { id: "invest", label: "Invest", icon: Layers, to: "/assets" },
  { id: "fund", label: "Fund Wallet", icon: Plus, to: "/wallet" },
  {
    id: "withdraw",
    label: "Withdraw",
    icon: RefreshCw,
    to: "/wallet",
    disabled: !WITHDRAWALS_ENABLED,
  },
  { id: "portfolio", label: "Portfolio", icon: PieChart, to: "/portfolio" },
  { id: "statement", label: "Statement", icon: Download, to: "/transactions" },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {quickActions.map(({ id, label, icon: Icon, to, disabled }) =>
        disabled ? (
          <button
            key={id}
            type="button"
            disabled
            title={WITHDRAWALS_UNAVAILABLE_MESSAGE}
            className="flex cursor-not-allowed flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center opacity-50 shadow-sm"
          >
            <Icon className="h-5 w-5 text-vestra-textDark" />
            <span className="font-inter text-sm font-medium text-vestra-textDark">
              {label}
            </span>
          </button>
        ) : (
        <Link
          key={id}
          to={to}
          className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center shadow-sm transition-colors hover:border-vestra-accent/40 hover:bg-vestra-accent/5"
        >
          <Icon className="h-5 w-5 text-vestra-textDark" />
          <span className="font-inter text-sm font-medium text-vestra-textDark">
            {label}
          </span>
        </Link>
        ),
      )}
    </div>
  );
}
