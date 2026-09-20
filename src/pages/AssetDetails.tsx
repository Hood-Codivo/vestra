import {
  AlertTriangle,
  ArrowLeft,
  Coins,
  ExternalLink,
  FileText,
  Globe,
  ImageOff,
  Info,
  Loader2,
  MapPin,
  Plus,
  ScrollText,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "../components/DashboardLayout";
import {
  currencyName,
  formatDayMonthYear,
  formatMoneyFull,
  getTokenStatus,
  tokenAvailable,
  tokenProgress,
  tokenRaised,
  tokenStatusStyles,
  tokenYield,
} from "../components/opportunities/tokenFormat";
import { useAuth } from "../context/AuthContext";
import { useMemberTokens } from "../hooks/useMemberTokens";
import { useTokenById } from "../hooks/useTokenById";
import type { GetEquityToken } from "../lib/api/tokens";
import { sanitizeHtml } from "../lib/sanitizeHtml";

type TabId = "about" | "memo" | "documents";

const riskStyles: Record<string, string> = {
  low: "bg-vestra-teal/10 text-vestra-teal",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-red-50 text-red-600",
};

const memoClasses =
  "text-sm leading-relaxed text-vestra-textDark [&_a]:text-vestra-accent [&_a]:underline [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_li]:mt-1 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_strong]:font-semibold [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5";

function isHttpUrl(value: string | undefined): value is string {
  return Boolean(value) && /^https?:\/\//i.test(value as string);
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
      <span className="shrink-0 text-vestra-textDarkMuted">{label}</span>
      <span className="text-right font-medium text-vestra-textDark">
        {children}
      </span>
    </div>
  );
}

function Pill({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

function BackToOpportunities() {
  return (
    <Link
      to="/assets"
      className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
    >
      <ArrowLeft className="h-4 w-4" />
      Back to Investment Opportunities
    </Link>
  );
}

export function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [imageFailed, setImageFailed] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("about");

  const location = useLocation();
  const passedToken = (location.state as { token?: GetEquityToken } | null)
    ?.token;
  const hasPassedToken = passedToken?._id === id;

  const lookup = useTokenById(id);
  // A holding opened from Portfolio may not carry every offering field (memo,
  // documents, raised amount), so fill any gaps from the public listing when
  // the token is in it; fields only the holding has are kept.
  const token = useMemo(
    () =>
      hasPassedToken
        ? ({ ...passedToken, ...lookup.token } as GetEquityToken)
        : lookup.token,
    [hasPassedToken, passedToken, lookup.token],
  );
  const isLoading = hasPassedToken ? false : lookup.isLoading;
  const isError = hasPassedToken ? false : lookup.isError;
  const notFound = hasPassedToken ? false : lookup.notFound;
  const refetch = lookup.refetch;
  const memberTokensQuery = useMemberTokens(user?.getEquityMemberId);

  const memoHtml = useMemo(() => {
    const raw = token?.asset?.memo?.memo;
    return raw ? sanitizeHtml(raw) : null;
  }, [token]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="mx-auto flex max-w-6xl items-center justify-center py-32">
          <Loader2 className="h-8 w-8 animate-spin text-vestra-textDarkMuted" />
        </div>
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-6xl space-y-6 pb-16">
          <BackToOpportunities />
          <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm text-red-600">
              We couldn&apos;t load this investment. Please try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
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
        <div className="mx-auto max-w-6xl space-y-6 pb-16">
          <BackToOpportunities />
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <h2 className="font-newsreader text-2xl text-vestra-textDark">
              Investment Not Found
            </h2>
            <p className="mt-3 text-sm text-vestra-textDarkMuted">
              This investment isn&apos;t in the current listing. It may have
              closed, or the link may be out of date.
            </p>
            <Link
              to="/assets"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              Browse Investments
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const status = getTokenStatus(token);
  const currency = token.currency;
  const raised = tokenRaised(token);
  const progress = tokenProgress(token);
  const documents = (token.asset?.documents ?? []).filter((doc) =>
    isHttpUrl(doc.url),
  );
  const about = token.asset?.about?.trim();
  const website = isHttpUrl(token.asset?.website) ? token.asset.website : null;
  const holding = memberTokensQuery.data?.data.data.find(
    (t) => t._id === token._id,
  );
  const position = memberTokensQuery.isLoading
    ? "—"
    : Number(holding?.balance ?? 0).toLocaleString("en-US", {
        maximumFractionDigits: 2,
      });
  const coSponsors = token.co_sponsors ?? [];
  const showMonthlyPayout =
    Boolean(token.monthly_payout_enabled) && token.monthly_interest > 0;

  const stats = [
    {
      label: "Raise Amount",
      value: formatMoneyFull(token.raise_amount, currency),
    },
    { label: "Interest Rate", value: `${tokenYield(token)}%`, suffix: "p.a." },
    { label: "Investment Period", value: `${token.tenor} days` },
  ];

  const tabs: { id: TabId; label: string; icon: typeof Info }[] = [
    { id: "about", label: "About", icon: Info },
    ...(memoHtml
      ? [{ id: "memo" as const, label: "Investment Memo", icon: ScrollText }]
      : []),
    ...(documents.length > 0
      ? [
          {
            id: "documents" as const,
            label: "Supporting Documents",
            icon: FileText,
          },
        ]
      : []),
  ];

  const investNow = () => navigate(`/invest/${token._id}`);
  const goBack = () => (hasPassedToken ? navigate(-1) : navigate("/assets"));

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-6 pb-16">
        <nav className="flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-vestra-textDark transition-colors hover:bg-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <Link
            to="/assets"
            className="text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
          >
            Invest
          </Link>
          <span className="text-vestra-textDarkMuted">/</span>
          <span className="truncate font-medium text-vestra-textDark">
            {token.name}
          </span>
        </nav>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4 md:gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 md:h-20 md:w-20">
                {token.image && !imageFailed ? (
                  <img
                    src={token.image}
                    alt={token.name}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-contain p-1.5"
                  />
                ) : (
                  <ImageOff className="h-7 w-7 text-slate-300" />
                )}
              </div>
              <div className="min-w-0">
                <h1 className="font-newsreader text-2xl leading-tight text-vestra-textDark md:text-4xl">
                  {token.name}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-sm font-medium text-vestra-textDark">
                    {token.asset?.industry ?? token.investment_category}
                  </span>
                  <span
                    className={`rounded-md px-2.5 py-1 text-sm font-medium ${tokenStatusStyles[status]}`}
                  >
                    {status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-1 text-sm text-vestra-textDarkMuted">
                    <MapPin className="h-4 w-4" />
                    {token.country}
                  </span>
                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Company website"
                      className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-vestra-textDark transition-colors hover:bg-slate-200"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={investNow}
              className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-vestra-sidebar px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <Plus className="h-4 w-4" />
              Invest Now
            </button>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-vestra-textDarkMuted">{stat.label}</p>
              <p className="mt-2 font-newsreader text-2xl text-vestra-textDark">
                {stat.value}
                {stat.suffix && (
                  <span className="ml-1.5 font-inter text-sm text-vestra-textDarkMuted">
                    {stat.suffix}
                  </span>
                )}
              </p>
            </div>
          ))}
          <div className="rounded-2xl border border-vestra-sidebar/10 bg-vestra-sidebar/5 p-5 shadow-sm">
            <p className="text-sm text-vestra-textDarkMuted">Your Position</p>
            <p className="mt-2 flex items-center gap-2 font-newsreader text-2xl text-vestra-textDark">
              <Coins className="h-5 w-5 text-vestra-accent" />
              {position}
            </p>
          </div>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-newsreader text-2xl text-vestra-textDark">
              {formatMoneyFull(raised, currency)}
              <span className="ml-2 font-inter text-sm text-vestra-textDarkMuted">
                of {formatMoneyFull(token.raise_amount, currency)}
              </span>
            </p>
            <span className="font-inter text-sm font-medium text-vestra-teal">
              {progress.toFixed(1)}%
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-vestra-teal"
            />
          </div>
          <p className="mt-3 text-sm text-vestra-textDarkMuted">
            {formatMoneyFull(raised, currency)} raised
            <span className="mx-2">&bull;</span>
            {formatMoneyFull(token.raise_amount, currency)} goal
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
            <div
              role="tablist"
              className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 p-2"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white text-vestra-textDark shadow-sm"
                        : "text-vestra-textDarkMuted hover:text-vestra-textDark"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="p-5 md:p-6">
              {activeTab === "about" && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-vestra-textDark">
                  {about || "No description available for this investment."}
                </p>
              )}

              {activeTab === "memo" && memoHtml && (
                <div
                  className={memoClasses}
                  dangerouslySetInnerHTML={{ __html: memoHtml }}
                />
              )}

              {activeTab === "documents" && (
                <ul className="divide-y divide-slate-100">
                  {documents.map((doc) => (
                    <li key={doc._id}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 py-3 text-sm font-medium text-vestra-textDark transition-colors hover:text-vestra-accent"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <FileText className="h-4 w-4 shrink-0 text-vestra-textDarkMuted" />
                          <span className="truncate">{doc.name}</span>
                        </span>
                        <ExternalLink className="h-4 w-4 shrink-0 text-vestra-textDarkMuted" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="font-newsreader text-xl text-vestra-textDark">
                Order Availability
              </h2>
              <div className="mt-3 border-t border-slate-100">
                <DetailRow label="Available to Buy">
                  <span className="text-vestra-teal">
                    {formatMoneyFull(tokenAvailable(token), currency)}
                  </span>
                </DetailRow>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="font-newsreader text-xl text-vestra-textDark">
                Investment Details
              </h2>
              <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                {token.asset?.industry && (
                  <DetailRow label="Industry">{token.asset.industry}</DetailRow>
                )}
                <DetailRow label="Investment Type">
                  <Pill className="bg-slate-100 text-vestra-textDark">
                    {token.investment_type}
                  </Pill>
                </DetailRow>
                <DetailRow label="Risk Level">
                  <Pill
                    className={
                      riskStyles[token.risk?.toLowerCase()] ??
                      "bg-slate-100 text-vestra-textDark"
                    }
                  >
                    {token.risk}
                  </Pill>
                </DetailRow>
                <DetailRow label="Country">{token.country}</DetailRow>
                {coSponsors.length > 0 && (
                  <DetailRow label="Co-sponsors">
                    {coSponsors.join(", ")}
                  </DetailRow>
                )}
                <DetailRow label="Payout Frequency">
                  {token.payout_frequency}
                </DetailRow>
                {showMonthlyPayout && (
                  <DetailRow label="Monthly Payout Option">
                    {token.monthly_interest.toFixed(2)}% per annum
                  </DetailRow>
                )}
                <DetailRow label="Maturity Date">
                  {formatDayMonthYear(token.maturity)}
                </DetailRow>
                <DetailRow label="Currency">{currencyName(currency)}</DetailRow>
              </div>

              <div className="mt-2 rounded-lg bg-slate-50 px-3 text-vestra-textDark">
                <DetailRow label="Minimum Investment">
                  {formatMoneyFull(token.min_trade?.buy ?? 0, currency)}
                </DetailRow>
              </div>
            </section>

            <button
              type="button"
              onClick={investNow}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-vestra-sidebar px-6 py-3.5 font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep"
            >
              <Plus className="h-4 w-4" />
              Invest Now
            </button>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
