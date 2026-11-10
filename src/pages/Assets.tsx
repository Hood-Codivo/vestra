import { AlertTriangle, RefreshCw, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DashboardLayout } from "../components/DashboardLayout";
import { FeaturedTokenCard } from "../components/opportunities/FeaturedTokenCard";
import { TokenCard } from "../components/opportunities/TokenCard";
import { TokenCardSkeleton } from "../components/opportunities/TokenCardSkeleton";
import {
  TokenFilterBar,
  type TokenSortOption,
} from "../components/opportunities/TokenFilterBar";
import { TokenPagination } from "../components/opportunities/TokenPagination";
import {
  getTokenStatus,
  tokenYield,
} from "../components/opportunities/tokenFormat";
import { useInvestmentCatalog } from "../hooks/useInvestmentCatalog";
import type { GetEquityToken } from "../lib/api/tokens";
import { ApiError } from "../lib/http";

// Dangote Petroleum Refinery IPO - pinned as the featured opportunity whenever
// it is open and present in the loaded page of tokens.
const FEATURED_SYMBOL = "DPRI";
const PAGE_SIZE = 10;
const categories = ["All Types", "SAFE", "Equity", "Debt", "Fixed Interest", "Treasury", "Fund", "Commodity"];

export function Assets() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const raising = searchParams.get("view") === "raising";
  const [maxMinimum, setMaxMinimum] = useState("");
  const [budgetCurrency, setBudgetCurrency] = useState("NGN");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Types");
  const [sort, setSort] = useState<TokenSortOption>("yield");

  // Debounced so each keystroke doesn't fire its own request.
  useEffect(() => {
    const handle = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(handle);
  }, [search]);

  // Search and type filters both apply across the catalog on the server.
  const investmentType = activeCategory === "All Types" ? undefined : activeCategory.toLowerCase();
  const { data, isLoading, isError, error, refetch, isFetching } = useInvestmentCatalog({
    name: debouncedSearch || undefined,
    investmentType,
  }, raising);

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleCategoryChange(value: string) {
    setActiveCategory(value);
    setPage(1);
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const tokens = data ?? [];

  const filtered = useMemo(() => {
    return tokens.filter((token) => {
      if (!maxMinimum) return true;
      const minimum = token.min_trade?.buy;
      return token.currency?.toUpperCase() === budgetCurrency && minimum != null &&
        Number.isFinite(Number(minimum)) && Number(minimum) >= 0 && Number(minimum) <= Number(maxMinimum);
    }).sort((a, b) => {
      if (sort === "yield") return tokenYield(b) - tokenYield(a);
      if (sort === "minimum")
        return (a.min_trade?.buy ?? 0) - (b.min_trade?.buy ?? 0);
      // Tokens with no maturity (e.g. stocks) sort last, not as if they
      // matured at the Unix epoch.
      const aTime = a.maturity ? new Date(a.maturity).getTime() : Infinity;
      const bTime = b.maturity ? new Date(b.maturity).getTime() : Infinity;
      return aTime - bTime;
    });
  }, [tokens, sort, maxMinimum, budgetCurrency]);
  const totalInstruments = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalInstruments / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleTokens = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const featured = useMemo(() => {
    const open = filtered.filter((t) => getTokenStatus(t) === "Open");
    const pinned = open.find((t) => t.symbol === FEATURED_SYMBOL);
    if (pinned) return pinned;
    const pool = open.length > 0 ? open : filtered;
    return pool.reduce<GetEquityToken | null>((best, current) => {
      if (!best) return current;
      return tokenYield(current) > tokenYield(best) ? current : best;
    }, null);
  }, [filtered]);

  return (
    <DashboardLayout
      title="Investment Opportunities"
      subtitle={today}
      topbarSearch={
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
          <input
            type="search"
            aria-label="Search investments by name"
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search investments..."
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
          />
        </div>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        {[false, true].map((value) => (
          <button key={String(value)} type="button" aria-pressed={raising === value}
            onClick={() => {
              setSearchParams((previous) => {
                const next = new URLSearchParams(previous);
                if (value) next.set("view", "raising"); else next.delete("view");
                return next;
              });
              setPage(1);
            }}
            className={`min-h-10 rounded-full px-4 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:ring-vestra-accent ${raising === value ? "bg-vestra-sidebar text-white" : "border border-slate-200 bg-white text-vestra-textDark"}`}
          >{value ? "Now Raising" : "All Investments"}</button>
        ))}
      </div>
      <TokenFilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        sort={sort}
        onSortChange={(value) => { setSort(value); setPage(1); }}
      />

      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1 text-sm text-vestra-textDarkMuted">
          Minimum buy amount
          <select value={maxMinimum} onChange={(event) => { setMaxMinimum(event.target.value); setPage(1); }}
            className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 py-2 text-vestra-textDark focus-visible:ring-2 focus-visible:ring-vestra-accent">
            <option value="">Any amount</option>
            {[1000, 5000, 10000, 50000, 100000].map((amount) => (
              <option key={amount} value={amount}>Up to {amount.toLocaleString("en-US")}</option>
            ))}
          </select>
        </label>
        {maxMinimum && <label className="flex flex-col gap-1 text-sm text-vestra-textDarkMuted">
          Currency
          <select value={budgetCurrency} onChange={(event) => { setBudgetCurrency(event.target.value); setPage(1); }}
            className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 py-2 text-vestra-textDark focus-visible:ring-2 focus-visible:ring-vestra-accent">
            {Array.from(new Set(["NGN", "USD", ...tokens.map((token) => token.currency?.toUpperCase()).filter(Boolean)])).sort().map((currency) => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </label>}
      </div>

      <div className="space-y-10 pb-16">
        {isError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm text-red-600">
              {error instanceof ApiError
                ? error.message
                : "We couldn't load investment opportunities."}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <TokenCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {featured && (
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
                  Featured Opportunity
                </p>
                <FeaturedTokenCard
                  token={featured}
                  onInvest={() => navigate(`/invest/${featured._id}`)}
                />
              </div>
            )}

            <div id="all-investments">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-newsreader text-2xl text-vestra-textDark">
                  {raising ? "Now Raising" : "All Investments"}
                </h2>
                <p className="text-sm text-vestra-textDarkMuted">
                  {totalInstruments.toLocaleString("en-US")} instrument{totalInstruments === 1 ? "" : "s"} available
                </p>
              </div>

              {filtered.length > 0 ? (
                <div
                  className={`mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 transition-opacity ${isFetching ? "opacity-60" : ""}`}
                >
                  {visibleTokens.map((token, i) => (
                    <TokenCard
                      key={token._id}
                      token={token}
                      index={i}
                      onInvest={() => navigate(`/invest/${token._id}`)}
                      onViewDetails={() => navigate(`/assets/${token._id}`, { state: { token } })}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-12 text-center">
                  <p className="text-vestra-textDarkMuted">
                    No investments match your filters. Try another investment
                    type, change your minimum buy amount, or adjust your search.
                  </p>
                </div>
              )}

              {data && (
                <div className="mt-8">
                  <TokenPagination
                    page={currentPage}
                    pages={totalPages}
                    total={totalInstruments}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </div>

    </DashboardLayout>
  );
}
