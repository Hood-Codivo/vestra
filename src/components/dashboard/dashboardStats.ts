import type { GetEquityOrder } from "../../lib/api/orders";
import type { GetEquityMemberTokenBalance } from "../../lib/api/tokens";
import { formatMoneyFull } from "../opportunities/tokenFormat";
import type { SummaryStat } from "./SummaryStatCard";
import { cumulativeInvestedSeries, weightedYield } from "./dashboardMetrics";

export function dashboardMetricsList(
  orders: GetEquityOrder[],
  holdings: GetEquityMemberTokenBalance[],
  walletBalanceNgn: number,
): SummaryStat[] {
  const currency = holdings[0]?.currency ?? orders[0]?.currency ?? "NGN";

  // Real total value and returns - the sum of each holding's real value/
  // earnings from GetEquity's ledger (/getequity/members/tokens/{memberId}),
  // not derived by summing buy/sell orders client-side.
  const portfolioValue = holdings.reduce((sum, t) => sum + t.value, 0);
  const totalReturns = holdings.reduce((sum, t) => sum + t.earnings, 0);

  const series = cumulativeInvestedSeries(orders);
  let portfolioTrend: SummaryStat["trend"];
  if (series.length >= 2) {
    const first = series[0].value;
    const last = series[series.length - 1].value;
    const trendUp = last >= first;
    const change =
      first !== 0
        ? `${trendUp ? "+" : ""}${(((last - first) / Math.abs(first)) * 100).toFixed(1)}%`
        : `${trendUp ? "+" : "-"}${formatMoneyFull(Math.abs(last - first), currency)}`;
    portfolioTrend = { change, trendUp, sparkline: series.map((p) => p.value) };
  }

  return [
    {
      id: "portfolio-value",
      label: "Total Portfolio Value",
      value: formatMoneyFull(portfolioValue, currency),
      trend: portfolioTrend,
    },
    {
      id: "total-returns",
      label: "Total Returns",
      value: formatMoneyFull(totalReturns, currency),
    },
    {
      id: "annual-yield",
      label: "Annual Yield",
      value: `${weightedYield(orders).toFixed(1)}%`,
    },
    {
      id: "wallet-balance",
      label: "Wallet Balance",
      value: formatMoneyFull(walletBalanceNgn, "NGN"),
    },
  ];
}
