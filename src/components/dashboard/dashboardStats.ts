import type { GetEquityOrder } from "../../lib/api/orders";
import { formatMoneyFull } from "../opportunities/tokenFormat";
import type { SummaryStat } from "./SummaryStatCard";
import {
  accruedReturns,
  cumulativeInvestedSeries,
  netInvested,
  weightedYield,
} from "./dashboardMetrics";

export function dashboardMetricsList(
  orders: GetEquityOrder[],
  walletBalanceNgn: number,
): SummaryStat[] {
  const currency = orders[0]?.currency ?? "NGN";
  const invested = netInvested(orders);
  const portfolioValue = invested + walletBalanceNgn;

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
      value: formatMoneyFull(accruedReturns(orders), currency),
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
