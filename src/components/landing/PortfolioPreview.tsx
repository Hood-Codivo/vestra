import {
  Briefcase,
  Calendar,
  CalendarClock,
  FileText,
  LayoutDashboard,
  Settings,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { portfolioFeatures } from "../../data/landing";

const featureIcons = [TrendingUp, CalendarClock, Wallet, FileText];

const sidebarItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Briefcase, label: "Investments", active: false },
  { icon: Wallet, label: "Wallet", active: false },
  { icon: FileText, label: "Transactions", active: false },
  { icon: Calendar, label: "Reports", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const stats = [
  {
    label: "Total Portfolio Value",
    value: "₦24,568,300",
    delta: "+12.6% vs last month",
  },
  {
    label: "Total Earnings",
    value: "₦2,346,700",
    delta: "+6.7% vs last month",
  },
];

const maturities = [
  {
    name: "FGN Bond 15.6% 2030",
    note: "Matures in 60 days",
    amount: "₦1,000,000",
  },
  { name: "91-Day T-Bill", note: "Matures in 17 days", amount: "₦1,200,000" },
];

export function PortfolioPreview() {
  return (
    <section className="bg-landing-cream px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/40">
            Your portfolio, always with you.
          </p>
          <h2 className="mt-4 font-[Newsreader] text-4xl leading-tight text-landing-ink md:text-5xl">
            Track, manage, and grow in one intelligent platform.
          </h2>

          <div className="mt-9 space-y-3">
            {portfolioFeatures.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <div
                  className={`flex items-center gap-3 rounded-xl px-5 py-4 text-base font-medium ${
                    feature.active
                      ? "bg-white text-landing-ink shadow-sm"
                      : "text-black/55"
                  }`}
                  key={feature.title}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFFFFB2] text-landing-ink">
                    <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
                  </span>
                  {feature.title}
                </div>
              );
            })}
          </div>

          <a
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-landing-gold hover:text-landing-goldMuted"
            href="#assets"
          >
            Explore the Platform →
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-[13rem_1fr]">
            <aside className="flex flex-col bg-landing-bg px-5 py-6 text-white">
              <p className="font-serif text-xl">Vestra</p>
              <nav className="mt-8 flex-1 space-y-1">
                {sidebarItems.map((item) => (
                  <div
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      item.active
                        ? "bg-white/10 font-medium text-white"
                        : "text-white/55"
                    }`}
                    key={item.label}
                  >
                    <item.icon aria-hidden="true" size={16} strokeWidth={1.8} />
                    {item.label}
                  </div>
                ))}
              </nav>
              <p className="text-sm text-landing-gold">→ Log out</p>
            </aside>

            <div className="px-6 py-6">
              <h3 className="text-lg font-semibold text-landing-ink">
                Welcome back, Adeola
              </h3>
              <p className="text-sm text-black/50">
                Here&apos;s your portfolio overview.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div
                    className="rounded-xl bg-black/[0.03] px-4 py-3"
                    key={stat.label}
                  >
                    <p className="text-xs uppercase tracking-wide text-black/40">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-lg font-semibold text-landing-ink">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-landing-gold">
                      {stat.delta}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-black/5 bg-white px-4 py-3">
                <p className="text-sm font-semibold text-landing-ink">
                  Portfolio Growth
                </p>
                <svg
                  aria-hidden="true"
                  className="mt-2 h-16 w-full"
                  preserveAspectRatio="none"
                  viewBox="0 0 300 60"
                >
                  <path
                    d="M0 44 Q 30 40 60 42 T 120 36 T 180 30 T 240 24 T 300 12"
                    fill="none"
                    stroke="#132a22"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="mt-4 rounded-xl border border-black/5 bg-white px-4 py-3">
                <p className="text-sm font-semibold text-landing-ink">
                  Upcoming Maturities
                </p>
                <div className="mt-2 divide-y divide-black/5">
                  {maturities.map((item) => (
                    <div
                      className="flex items-center justify-between py-2.5 text-sm"
                      key={item.name}
                    >
                      <div>
                        <p className="font-medium text-landing-ink">
                          {item.name}
                        </p>
                        <p className="text-xs text-black/45">{item.note}</p>
                      </div>
                      <p className="font-semibold text-landing-ink">
                        {item.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
