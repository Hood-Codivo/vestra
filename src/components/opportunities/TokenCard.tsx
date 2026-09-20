import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";
import { useState } from "react";
import type { GetEquityToken } from "../../lib/api/tokens";
import {
  formatDate,
  formatMoney,
  formatTenor,
  tokenProgress,
  tokenYield,
} from "./tokenFormat";

interface TokenCardProps {
  token: GetEquityToken;
  index: number;
  onInvest: () => void;
  onViewDetails: () => void;
}

export function TokenCard({
  token,
  index,
  onInvest,
  onViewDetails,
}: TokenCardProps) {
  const yieldValue = tokenYield(token);
  const pricePerUnit = token.price?.buy || 1;
  const minimumUnits = (token.min_trade?.buy ?? 0) / pricePerUnit;
  const progress = tokenProgress(token);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: Math.min(index, 8) * 0.05,
        duration: 0.35,
        ease: "easeOut",
      }}
      whileHover={{ y: -2 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-vestra-textDark">
            {token.investment_category}
          </span>
          <div className="text-right">
            <p className="font-newsreader text-2xl text-vestra-textDark">
              {yieldValue}%
            </p>
            <p className="text-xs text-vestra-textDarkMuted">Annual yield</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
            {token.image && !imageFailed ? (
              <img
                src={token.image}
                alt={token.name}
                onError={() => setImageFailed(true)}
                className="h-full w-full object-contain p-1.5"
              />
            ) : (
              <ImageOff className="h-6 w-6 text-slate-300" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-lg font-semibold text-vestra-textDark">
              {token.name}
            </h3>
            <p className="mt-1 text-sm text-vestra-textDarkMuted">
              {token.investment_type} · Matures {formatDate(token.maturity)}
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                Duration
              </p>
              <p className="mt-1 font-medium text-vestra-textDark">
                {formatTenor(token.tenor)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                Minimum
              </p>
              <p className="mt-1 font-medium text-vestra-textDark">
                {formatMoney(token.min_trade?.buy ?? 0, token.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                Price/Unit
              </p>
              <p className="mt-1 font-medium text-vestra-textDark">
                {formatMoney(pricePerUnit, token.currency)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">
                Risk
              </p>
              <p className="mt-1 font-medium text-vestra-textDark">
                {token.risk}
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm text-vestra-textDarkMuted">
            Minimum buys{" "}
            <span className="font-medium text-vestra-textDark">
              {minimumUnits.toLocaleString("en-US", {
                maximumFractionDigits: 2,
              })}{" "}
              units
            </span>
          </p>
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-xs text-vestra-textDarkMuted">
            <span>Subscription</span>
            <span>{progress.toFixed(1)}% filled</span>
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

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onViewDetails}
            className="flex-1 rounded-lg bg-vestra-sidebar py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
          >
            Invest Now
          </button>
          <button
            type="button"
            onClick={onViewDetails}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50"
          >
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}
