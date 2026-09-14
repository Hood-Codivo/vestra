import {
  cumulativeInvestedSeries,
  netInvested,
  weightedYield,
} from "../dashboard/dashboardMetrics";
import type { SummaryStat } from "../dashboard/SummaryStatCard";
import { formatMoneyFull } from "../opportunities/tokenFormat";
import type { GetEquityOrder } from "../../lib/api/orders";
import { orderValue } from "./orderFormat";

export function portfolioStats(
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
        ? `${trendUp ? "+" : ""}${(((last - first) / Math.abs(first)) * 100).toFixed(1)}`
        : `${trendUp ? "+" : "-"}${formatMoneyFull(Math.abs(last - first), currency)}`;
    portfolioTrend = { change, trendUp, sparkline: series.map((p) => p.value) };
  }

  const now = new Date();
  const investedThisMonth = orders
    .filter(
      (o) =>
        o.type === "Buy" &&
        new Date(o.createdAt).getMonth() === now.getMonth() &&
        new Date(o.createdAt).getFullYear() === now.getFullYear(),
    )
    .reduce((sum, o) => sum + orderValue(o), 0);
  let investedTrend: SummaryStat["trend"];
  if (investedThisMonth > 0) {
    investedTrend = {
      change: `+${formatMoneyFull(investedThisMonth, currency)} this month`,
      trendUp: true,
      sparkline: series.map((p) => p.value),
    };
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
      id: "total-invested",
      label: "Total Invested",
      value: formatMoneyFull(invested, currency),
      trend: investedTrend,
    },
    {
      id: "total-returns",
      label: "Total Returns",
      value: formatMoneyFull(0, currency),
      trend:
        yieldRate > 0
          ? { change: `${yieldRate.toFixed(1)}% weighted yield`, trendUp: true }
          : undefined,
    },
    {
      id: "available-cash",
      label: "Available Cash",
      value: formatMoneyFull(walletBalanceNgn, "NGN"),
    },
  ];
}
