import {
  cumulativeInvestedSeries,
  weightedYield,
} from "../dashboard/dashboardMetrics";
import type { SummaryStat } from "../dashboard/SummaryStatCard";
import { formatMoneyFull } from "../opportunities/tokenFormat";
import type { GetEquityOrder } from "../../lib/api/orders";
import type { GetEquityMemberTokenBalance } from "../../lib/api/tokens";

export function portfolioStats(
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
        ? `${trendUp ? "+" : ""}${(((last - first) / Math.abs(first)) * 100).toFixed(1)}`
        : `${trendUp ? "+" : "-"}${formatMoneyFull(Math.abs(last - first), currency)}`;
    portfolioTrend = { change, trendUp, sparkline: series.map((p) => p.value) };
  }

  const yieldRate = weightedYield(orders);

  return [
    {
      id: "portfolio-value",
      label: "Total Portfolio Value",
      value: formatMoneyFull(portfolioValue, currency),
      trend: portfolioTrend,
    },
    {
      id: "available-cash",
      label: "Available Cash",
      value: formatMoneyFull(walletBalanceNgn, "NGN"),
    },
  ];
}
