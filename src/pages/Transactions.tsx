import { AlertTriangle, Download, FileDown, RefreshCw } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useMemo, useState } from "react";
import { DashboardLayout } from "../components/DashboardLayout";
import {
  TransactionFilters,
  type DateFilter,
  type TypeFilter,
} from "../components/transactions/TransactionFilters";
import { TransactionList } from "../components/transactions/TransactionList";
import {
  formatTransactionAmount,
  transactionLabel,
  transactionVolume,
} from "../components/transactions/transactionFormat";
import { useTransactions } from "../hooks/useTransactions";
import type { GetEquityTransaction } from "../lib/api/transactions";
import { ApiError } from "../lib/http";

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const dateFilterDays: Partial<Record<DateFilter, number>> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

function downloadCsv(rows: GetEquityTransaction[]) {
  const header = [
    "Transaction ID",
    "Description",
    "Type",
    "Date",
    "Reference",
    "Amount",
    "Volume",
    "Status",
  ];
  const lines = rows.map((tx) => {
    const volume = transactionVolume(tx);
    return [
      tx._id,
      transactionLabel(tx.type),
      tx.type,
      tx.createdAt,
      tx.reference,
      formatTransactionAmount(tx.amount, tx.currency),
      volume !== undefined ? `${volume} units` : "",
      tx.status,
    ]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(",");
  });
  const csv = [header.join(","), ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `vestra-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadPdf(rows: GetEquityTransaction[]) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Vestra Transaction Statement", 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(
    `Generated ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`,
    14,
    25,
  );

  autoTable(doc, {
    startY: 32,
    head: [["Date", "Description", "Type", "Reference", "Amount", "Volume", "Status"]],
    body: rows.map((tx) => {
      const volume = transactionVolume(tx);
      return [
        new Date(tx.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        transactionLabel(tx.type),
        tx.type,
        tx.reference,
        formatTransactionAmount(tx.amount, tx.currency),
        volume !== undefined ? `${volume} units` : "—",
        tx.status,
      ];
    }),
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [12, 38, 32] },
  });

  doc.save(`vestra-statement-${new Date().toISOString().slice(0, 10)}.pdf`);
}

export function Transactions() {
  const [activeType, setActiveType] = useState<TypeFilter>("all");
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, error, refetch } = useTransactions();
  const transactions = data?.data ?? [];

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const filtered = useMemo(() => {
    const now = Date.now();
    return transactions.filter((tx) => {
      const matchesType = activeType === "all" || tx.type === activeType;
      const title = transactionLabel(tx.type);
      const matchesSearch = title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      let matchesDate = true;
      if (dateFilter === "year") {
        matchesDate =
          new Date(tx.createdAt).getFullYear() === new Date().getFullYear();
      } else {
        const days = dateFilterDays[dateFilter];
        if (days) {
          const diff = (now - new Date(tx.createdAt).getTime()) / MS_PER_DAY;
          matchesDate = diff >= 0 && diff <= days;
        }
      }

      return matchesType && matchesSearch && matchesDate;
    });
  }, [transactions, activeType, search, dateFilter]);

  return (
    <DashboardLayout
      title="Transaction History"
      subtitle={today}
      topbarActions={
        <>
          <button
            type="button"
            onClick={() => downloadCsv(filtered)}
            disabled={filtered.length === 0}
            aria-label="Export CSV"
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 font-inter text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span className="hidden whitespace-nowrap sm:inline">
              Export CSV
            </span>
          </button>
          <button
            type="button"
            onClick={() => downloadPdf(filtered)}
            disabled={filtered.length === 0}
            aria-label="Download PDF"
            className="flex items-center gap-2 rounded-xl bg-vestra-sidebar p-2.5 font-inter text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
          >
            <FileDown className="h-4 w-4 shrink-0" />
            <span className="hidden whitespace-nowrap sm:inline">
              Download PDF
            </span>
          </button>
        </>
      }
    >
      <div className="space-y-6 pb-16">
        {isError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm text-red-600">
              {error instanceof ApiError
                ? error.message
                : "We couldn't load your transactions."}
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
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
            <div className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          </div>
        ) : (
          <>
            <TransactionFilters
              activeType={activeType}
              onTypeChange={setActiveType}
              dateFilter={dateFilter}
              onDateFilterChange={setDateFilter}
              search={search}
              onSearchChange={setSearch}
              resultCount={filtered.length}
            />

            <TransactionList transactions={filtered} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
