import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { RecentActivityItem } from "./dashboardMetrics";
import { formatMoneyFull } from "../opportunities/tokenFormat";

function statusBadgeStyle(status: string) {
  const normalized = status.toLowerCase();
  if (normalized.includes("fail") || normalized.includes("cancel") || normalized.includes("reject")) {
    return "text-red-600 bg-red-50";
  }
  if (normalized.includes("pending")) return "text-orange-600 bg-orange-50";
  return "text-[#3D8B78] bg-[#5C9E8A1A]";
}

export function RecentTransactionsCard({
  items,
}: {
  items: RecentActivityItem[];
}) {
  const recent = items.slice(0, 5);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm font-inter md:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-vestra-textDark">
          Recent Transactions
        </h3>
        <Link
          to="/transactions"
          className="text-sm font-medium text-vestra-accent hover:text-vestra-accentHover"
        >
          View all →
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="mt-6 py-6 text-center text-sm text-vestra-textDarkMuted">
          Your investments and deposits will show up here.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {recent.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    item.isCredit
                      ? "bg-vestra-teal/10 text-vestra-teal"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {item.isCredit ? (
                    <ArrowRight className="h-4 w-4" />
                  ) : (
                    <ArrowLeft className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#0F2D26] font-inter">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-vestra-textDarkMuted">
                    {item.subtitle} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right flex flex-row items-end gap-2 justify-center">
                <p
                  className={`text-sm font-semibold ${
                    item.isCredit ? "text-vestra-teal" : "text-vestra-textDark"
                  }`}
                >
                  {item.isCredit ? "+" : "-"}
                  {formatMoneyFull(item.amount, item.currency)}
                </p>
                <span className={`text-[10px] p-1 rounded-md ${statusBadgeStyle(item.status)}`}>
                  {item.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
