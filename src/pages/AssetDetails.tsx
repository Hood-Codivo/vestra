import { AlertTriangle, ArrowLeft, ChevronRight, ImageOff, Loader2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { DashboardLayout } from "../components/DashboardLayout";
import {
  formatDate,
  formatMoney,
  formatTenor,
  getTokenStatus,
  tokenStatusStyles,
  tokenYield,
} from "../components/opportunities/tokenFormat";
import { useTokenById } from "../hooks/useTokenById";

function stripHtml(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [imageFailed, setImageFailed] = useState(false);
  const { token, isLoading, isError, notFound, refetch } = useTokenById(id);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="mx-auto flex max-w-4xl items-center justify-center py-32">
          <Loader2 className="h-8 w-8 animate-spin text-vestra-textMuted" />
        </div>
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-4xl space-y-8 pb-20">
          <Link
            to="/assets"
            className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Assets
          </Link>
          <div className="glass-card rounded-2xl p-12 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-vestra-textMuted">
              We couldn&apos;t load this investment. Please try again.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-vestra-accent px-6 py-2.5 font-medium text-white transition-colors hover:bg-vestra-accentHover"
            >
              Try again
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (notFound || !token) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-4xl space-y-8 pb-20">
          <Link
            to="/assets"
            className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Assets
          </Link>
          <div className="glass-card rounded-2xl p-12 text-center">
            <h2 className="mb-3 text-2xl font-bold text-white">Asset Not Found</h2>
            <p className="mb-6 text-vestra-textMuted">
              This investment isn&apos;t in the current listing. It may have closed, or the
              link may be out of date.
            </p>
            <Link
              to="/assets"
              className="inline-flex items-center gap-2 rounded-full bg-vestra-accent px-6 py-2.5 font-medium text-white transition-colors hover:bg-vestra-accentHover"
            >
              Browse Assets
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const status = getTokenStatus(token);
  const about = token.asset?.about ? stripHtml(token.asset.about) : null;

  const metrics = [
    { label: "Annual Yield", value: `${tokenYield(token)}%` },
    { label: "Min. Investment", value: formatMoney(token.min_trade?.buy ?? 0, token.currency) },
    { label: "Risk Level", value: token.risk },
    { label: "Payout", value: token.payout_frequency },
  ];

  const details = [
    { label: "Duration", value: formatTenor(token.tenor) },
    { label: "Maturity", value: formatDate(token.maturity) },
    { label: "Maximum Investment", value: formatMoney(token.max_trade?.buy ?? 0, token.currency) },
    { label: "Custodian", value: token.custodian ?? "—" },
    { label: "Rating", value: token.rating ?? "—" },
    { label: "Currency", value: token.currency },
  ];

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-10 pb-28 md:space-y-16">
        <Link
          to="/assets"
          className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Assets
        </Link>

        <div className="relative h-48 w-full overflow-hidden rounded-3xl bg-slate-50 md:h-56">
          {token.image && !imageFailed ? (
            <img
              src={token.image}
              alt={token.name}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-contain p-8 md:p-10"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-300">
              <ImageOff className="h-12 w-12" />
            </div>
          )}
        </div>

        {/* Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-vestra-textDark">
              <ShieldCheck className="h-4 w-4" />
              {token.investment_category}
            </span>
            <span
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${tokenStatusStyles[status]}`}
            >
              {status}
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            {token.name}
          </h1>
          {about && (
            <p className="max-w-2xl text-base leading-relaxed text-vestra-textMuted md:text-xl">
              {about}
            </p>
          )}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-2xl border-white/5 bg-white/5 p-5 md:p-6"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-vestra-textMuted">
                {metric.label}
              </p>
              <p className="text-base font-semibold text-white md:text-lg">{metric.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional details */}
        <section className="glass-card space-y-6 rounded-3xl border-white/5 bg-white/5 p-5 md:p-8">
          <h3 className="text-lg font-semibold text-white">Instrument Details</h3>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {details.map((detail) => (
              <div key={detail.label}>
                <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted">
                  {detail.label}
                </p>
                <p className="mt-1 truncate font-medium text-white">{detail.value}</p>
              </div>
            ))}
          </div>

          <div>
            <div className="flex justify-between text-xs text-vestra-textMuted">
              <span>Subscription</span>
              <span>{token.percentage}% filled</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${Math.min(token.percentage, 100)}%` }}
                className="h-full rounded-full bg-gradient-to-r from-vestra-accent to-blue-400"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="fixed bottom-0 left-16 right-0 z-20 flex justify-center border-t border-white/10 bg-vestra-accent/10 p-4 backdrop-blur-xl md:left-64 md:p-6">
          <button
            onClick={() => navigate(`/invest/${token._id}`)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-base font-semibold text-vestra-bg shadow-xl transition-colors hover:bg-gray-200 sm:w-auto md:px-12 md:py-4 md:text-lg"
          >
            Invest Now
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
