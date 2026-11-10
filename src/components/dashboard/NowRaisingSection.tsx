import { AlertTriangle, ChevronRight, ImageOff, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRaisingTokens } from "../../hooks/useRaisingTokens";
import type { GetEquityToken } from "../../lib/api/tokens";
import { formatMoneyFull, tokenProgress, tokenRaised } from "../opportunities/tokenFormat";

const VISIBLE_CARDS = 2;

function RaisingCard({ token, onInvest }: { token: GetEquityToken; onInvest: () => void }) {
  const [imageFailed, setImageFailed] = useState(false);
  const progress = tokenProgress(token);

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
          {token.image && !imageFailed ? (
            <img
              src={token.image}
              alt={token.name}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <ImageOff className="h-5 w-5 text-slate-300" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="line-clamp-2 text-base font-semibold leading-snug text-vestra-textDark">{token.name}</h4>
          <p className="mt-1 text-sm text-vestra-textDarkMuted">{token.symbol}</p>
        </div>
        <span className="shrink-0 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
          {token.investment_type}
        </span>
      </div>

      <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div style={{ width: `${progress}%` }} className="h-full rounded-full bg-vestra-teal" />
      </div>
      <div className="mt-2.5 flex items-center justify-between text-sm">
        <span className="font-medium text-vestra-teal">{progress.toFixed(1)}% funded</span>
        <span className="text-vestra-textDarkMuted">{formatMoneyFull(tokenRaised(token), token.currency)} raised</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Target</p>
          <p className="mt-1 font-medium text-vestra-textDark">{formatMoneyFull(token.raise_amount, token.currency)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-vestra-textDarkMuted">Min. Investment</p>
          <p className="mt-1 font-medium text-vestra-textDark">
            {formatMoneyFull(token.min_trade?.buy ?? 0, token.currency)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-end border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onInvest}
          className="inline-flex items-center gap-1 text-sm font-medium text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
        >
          Invest Now
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function NowRaisingSection() {
  const navigate = useNavigate();
  const { data, isLoading, isError, refetch } = useRaisingTokens();
  const tokens = (data?.data.data.tokens ?? []).slice(0, VISIBLE_CARDS);

  return (
    <div className="font-inter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <h3 className="font-newsreader text-2xl text-vestra-textDark">Now Raising</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-vestra-teal/10 px-2.5 py-1 text-xs font-medium text-vestra-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-vestra-teal" />
            Live
          </span>
        </div>
        <Link to="/assets?view=raising" className="text-sm font-medium text-vestra-accent hover:text-vestra-accentHover">
          View all raising →
        </Link>
      </div>

      <div className="mt-4">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Array.from({ length: VISIBLE_CARDS }).map((_, i) => (
              <div key={i} className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
            <AlertTriangle className="mx-auto h-6 w-6 text-red-400" />
            <p className="mt-2 text-sm text-red-600">We couldn&apos;t load open fundraising rounds.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        ) : tokens.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm text-vestra-textDarkMuted">No fundraising rounds are open right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tokens.map((token) => (
              <RaisingCard key={token._id} token={token} onInvest={() => navigate(`/invest/${token._id}`)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
