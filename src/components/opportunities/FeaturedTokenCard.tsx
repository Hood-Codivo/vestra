import { ArrowRight, ImageOff } from "lucide-react";
import { useState } from "react";
import type { GetEquityToken } from "../../lib/api/tokens";
import { formatMoney, formatTenor, tokenYield } from "./tokenFormat";

interface FeaturedTokenCardProps {
  token: GetEquityToken;
  onInvest: () => void;
}

export function FeaturedTokenCard({ token, onInvest }: FeaturedTokenCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-vestra-sidebar p-6 md:p-10">
      <div
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-white/10 sm:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-4 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-white/10 sm:block"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-xl gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white md:h-20 md:w-20">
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
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-vestra-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-vestra-sidebar">
                Featured
              </span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/80">
                {token.investment_category}
              </span>
            </div>

            <h3 className="mt-4 font-newsreader text-2xl text-white/95 md:text-3xl">
              {token.name}
            </h3>

            <div className="mt-6 flex flex-wrap gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Annual Yield
                </p>
                <p className="mt-1 font-newsreader text-xl text-vestra-accent">
                  {tokenYield(token)}%
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Duration
                </p>
                <p className="mt-1 font-newsreader text-xl text-vestra-accent">
                  {formatTenor(token.tenor)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  Min. Investment
                </p>
                <p className="mt-1 font-newsreader text-xl text-vestra-accent">
                  {formatMoney(token.min_trade?.buy ?? 0, token.currency)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <button
            type="button"
            onClick={onInvest}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-vestra-accent px-6 py-3 text-sm font-semibold text-vestra-sidebar transition-colors hover:bg-vestra-accentHover"
          >
            Invest Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
