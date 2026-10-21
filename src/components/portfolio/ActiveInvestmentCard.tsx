import { motion } from "framer-motion";
import type { GetEquityMemberTokenBalance } from "../../lib/api/tokens";
import { formatMoneyFull } from "../opportunities/tokenFormat";
import {
  daysUntilMaturity,
  holdingCategoryLabel,
  maturityProgress,
  percentGain,
} from "./holdingFormat";

interface ActiveInvestmentCardProps {
  token: GetEquityMemberTokenBalance;
  purchaseDate: string | undefined;
  index: number;
  onViewDetails: () => void;
  onSell: () => void;
}

export function ActiveInvestmentCard({
  token,
  purchaseDate,
  index,
  onViewDetails,
  onSell,
}: ActiveInvestmentCardProps) {
  const progress = maturityProgress(token, purchaseDate);
  const daysLeft = daysUntilMaturity(token);
  const gain = percentGain(token);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: Math.min(index, 8) * 0.05,
        duration: 0.35,
        ease: "easeOut",
      }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-vestra-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-vestra-accent">
          {holdingCategoryLabel(token)}
        </span>
        {daysLeft > 0 && daysLeft <= 30 && (
          <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-orange-600">
            Maturing Soon
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-semibold text-vestra-textDark">
        {token.name}
      </h3>
      {token.maturity && (
        <p className="mt-1 text-sm text-vestra-textDarkMuted">
          Matures{" "}
          {new Date(token.maturity).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
          {daysLeft > 0 && ` · ${daysLeft}d left`}
        </p>
      )}

      <div className="mt-4 flex items-baseline gap-2">
        <p className="font-newsreader text-2xl text-vestra-textDark">
          {formatMoneyFull(token.value, token.currency)}
        </p>
        {gain > 0 && (
          <span className="text-sm font-medium text-vestra-teal">
            +{gain.toFixed(2)}%
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-vestra-textDarkMuted">
        {Number(token.balance).toLocaleString("en-US")} units
        {token.monthly_interest > 0 && ` · ${token.monthly_interest}% monthly interest`}
      </p>

      <div className="mt-5">
        <div className="flex justify-between text-xs text-vestra-textDarkMuted">
          <span>Maturity progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="h-full rounded-full bg-gradient-to-r from-vestra-sidebar to-vestra-accent"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onViewDetails}
          className="rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
        >
          View Details
        </button>
        <button
          type="button"
          onClick={onSell}
          disabled
          title="Selling is currently unavailable."
          className="rounded-lg bg-vestra-sidebar py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-vestra-sidebar"
        >
          Sell
        </button>
      </div>
    </motion.div>
  );
}
