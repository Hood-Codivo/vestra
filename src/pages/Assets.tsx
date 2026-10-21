import { AlertTriangle, RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { useTokens } from "../hooks/useTokens";
import type { GetEquityToken } from "../lib/api/tokens";
import { ApiError } from "../lib/http";

// Dangote Petroleum Refinery IPO - pinned as the featured opportunity whenever
// it is open and present in the loaded page of tokens.
const FEATURED_SYMBOL = "DPRI";

export function Assets() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Types");
  const [sort, setSort] = useState<TokenSortOption>("yield");

  const { data, isLoading, isError, error, refetch, isFetching } =
    useTokens(page);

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

  const tokens = data?.data.data.tokens ?? [];

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(tokens.map((t) => t.investment_category)),
    );
    return ["All Types", ...unique];
  }, [tokens]);

  const filtered = useMemo(() => {
    const list = tokens.filter((token) => {
      const matchesSearch =
        token.name.toLowerCase().includes(search.trim().toLowerCase()) ||
        token.symbol.toLowerCase().includes(search.trim().toLowerCase());
      const matchesCategory =
        activeCategory === "All Types" ||
        token.investment_category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    return [...list].sort((a, b) => {
      if (sort === "yield") return tokenYield(b) - tokenYield(a);
      if (sort === "minimum")
        return (a.min_trade?.buy ?? 0) - (b.min_trade?.buy ?? 0);
      // Tokens with no maturity (e.g. stocks) sort last, not as if they
      // matured at the Unix epoch.
      const aTime = a.maturity ? new Date(a.maturity).getTime() : Infinity;
      const bTime = b.maturity ? new Date(b.maturity).getTime() : Infinity;
      return aTime - bTime;
    });
  }, [tokens, search, activeCategory, sort]);

  const featured = useMemo(() => {
    const open = tokens.filter((t) => getTokenStatus(t) === "Open");
    const pinned = open.find((t) => t.symbol === FEATURED_SYMBOL);
    if (pinned) return pinned;
    const pool = open.length > 0 ? open : tokens;
    return pool.reduce<GetEquityToken | null>((best, current) => {
      if (!best) return current;
      return tokenYield(current) > tokenYield(best) ? current : best;
    }, null);
  }, [tokens]);

  return (
    <DashboardLayout title="Investment Opportunities" subtitle={today}>
      <TokenFilterBar
        search={search}
        onSearchChange={handleSearchChange}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        sort={sort}
        onSortChange={setSort}
      />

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
                  All Investments
                </h2>
                <p className="text-sm text-vestra-textDarkMuted">
                  {filtered.length} instrument{filtered.length === 1 ? "" : "s"} available
                </p>
              </div>

              {filtered.length > 0 ? (
                <div
                  className={`mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 transition-opacity ${isFetching ? "opacity-60" : ""}`}
                >
                  {filtered.map((token, i) => (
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
                    No investments on this page match your filters. Try
                    adjusting them, or browse another page.
                  </p>
                </div>
              )}

              {data && (
                <div className="mt-8">
                  <TokenPagination
                    page={data.data.data.page}
                    pages={data.data.data.pages}
                    total={data.data.data.total}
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
