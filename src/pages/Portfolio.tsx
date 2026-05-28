import { useState } from "react";
import { DashboardLayout } from "../components/DashboardLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Lock,
  Unlock,
  Calendar,
  ArrowRight,
  Shield,
  Clock,
  DollarSign,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
// Mock Data
const summaryStats = [
  {
    label: "Total Invested",
    value: "NGN 7.4M",
    trend: "+12%",
    trendUp: true,
  },
  {
    label: "Total Earnings",
    value: "NGN 345K",
    trend: "+4.2%",
    trendUp: true,
  },
  {
    label: "Active Investments",
    value: "3",
    trend: null,
    trendUp: null,
  },
  {
    label: "Next Payout",
    value: "Jul 15",
    subtext: "$250 (Eurobond)",
  },
];
const investments = [
  {
    id: "eurobond",
    type: "eurobond",
    assetName: "FGN Eurobond",
    amount: "$5,000",
    yieldRate: "10.0%",
    status: "Paying Coupons",
    highlight: "Next payout in 14 days",
    progress: 15,
    accrued: "$425",
    currency: "USD",
  },
  {
    id: "v1",
    type: "tbill",
    assetName: "Nigerian Treasury Bills",
    amount: "NGN 2.4M",
    yieldRate: "14.5%",
    status: "Frozen",
    highlight: "Matures in 182 days",
    progress: 45,
    accrued: "NGN 156K",
    currency: "NGN",
  },
  {
    id: "v2",
    type: "bond",
    assetName: "FGN Savings Bond",
    amount: "NGN 5.0M",
    yieldRate: "16.2%",
    status: "Active",
    highlight: "Next payout in 45 days",
    progress: 15,
    accrued: "NGN 189K",
    currency: "NGN",
  },
];
const maturedInvestments = [
  {
    id: "m1",
    type: "tbill",
    assetName: "Nigerian Treasury Bills",
    principal: "NGN 1.5M",
    earned: "NGN 108K",
    payout: "NGN 1.608M",
    yieldRate: "14.4%",
    maturedOn: "May 02, 2026",
    daysToAct: 11,
    currency: "NGN",
  },
  {
    id: "m2",
    type: "bond",
    assetName: "FGN Savings Bond",
    principal: "NGN 2.0M",
    earned: "NGN 324K",
    payout: "NGN 2.324M",
    yieldRate: "16.2%",
    maturedOn: "Apr 28, 2026",
    daysToAct: 15,
    currency: "NGN",
  },
];
const completedInvestments = [
  {
    id: "c1",
    type: "tbill",
    assetName: "Nigerian Treasury Bills",
    principal: "NGN 1.0M",
    earned: "NGN 72K",
    totalReturn: "NGN 1.072M",
    yieldRate: "14.4%",
    duration: "182 days",
    completedOn: "Mar 12, 2026",
    currency: "NGN",
  },
  {
    id: "c2",
    type: "bond",
    assetName: "FGN Bond",
    principal: "NGN 3.0M",
    earned: "NGN 510K",
    totalReturn: "NGN 3.510M",
    yieldRate: "17.0%",
    duration: "2 years",
    completedOn: "Jan 20, 2026",
    currency: "NGN",
  },
  {
    id: "c3",
    type: "eurobond",
    assetName: "FGN Eurobond",
    principal: "$3,000",
    earned: "$600",
    totalReturn: "$3,600",
    yieldRate: "10.0%",
    duration: "2 years",
    completedOn: "Dec 05, 2025",
    currency: "USD",
  },
];
type TabId = "active" | "matured" | "completed";
export function Portfolio() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>("active");
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Frozen":
        return {
          icon: Lock,
          color: "text-blue-400",
          bg: "bg-blue-400/10",
          border: "border-blue-400/20",
        };
      case "Active":
        return {
          icon: Unlock,
          color: "text-green-400",
          bg: "bg-green-400/10",
          border: "border-green-400/20",
        };
      case "Paying Coupons":
        return {
          icon: DollarSign,
          color: "text-vestra-accent",
          bg: "bg-vestra-accent/10",
          border: "border-vestra-accent/20",
        };
      default:
        return {
          icon: Clock,
          color: "text-gray-400",
          bg: "bg-gray-400/10",
          border: "border-gray-400/20",
        };
    }
  };
  return (
    <DashboardLayout>
      <div className="space-y-10 md:space-y-12 pb-20">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            Portfolio
          </h1>
          <p className="text-vestra-textMuted text-base md:text-lg">
            Track your investments and earnings across all assets.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: i * 0.1,
              }}
              className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-2">
                {stat.label}
              </p>
              <div className="flex items-end justify-between">
                <p className="text-xl md:text-2xl font-bold text-white">
                  {stat.value}
                </p>
                {stat.trend && (
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-md ${stat.trendUp ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}
                  >
                    {stat.trend}
                  </span>
                )}
                {stat.subtext && (
                  <span className="text-xs font-medium text-vestra-accent">
                    {stat.subtext}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/10 pb-px overflow-x-auto">
          {(["active", "matured", "completed"] as TabId[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-4 sm:px-6 py-3 text-sm font-medium capitalize tracking-wider transition-colors relative ${activeTab === tab ? "text-vestra-accent" : "text-vestra-textMuted hover:text-vestra-accent"}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="portfolio-tab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-vestra-accent"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -10,
            }}
            transition={{
              duration: 0.2,
            }}
            className="space-y-6"
          >
            {activeTab === "active" &&
              (investments.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {investments.map((inv, i) => {
                    const statusConfig = getStatusConfig(inv.status);
                    const StatusIcon = statusConfig.icon;
                    return (
                      <motion.div
                        key={inv.id}
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: i * 0.1,
                        }}
                        whileHover={{
                          y: -4,
                        }}
                        className="glass-card bg-vestra-surface p-5 md:p-8 rounded-3xl border-white/5 relative group transition-all duration-300 hover:shadow-glow flex flex-col h-full"
                      >
                        {/* Top Row */}
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
                          <div>
                            <h3 className="text-xl font-bold text-white mb-1">
                              {inv.assetName}
                            </h3>
                            <p className="text-sm text-vestra-textMuted flex items-center gap-1.5">
                              {inv.type === "eurobond"
                                ? "USD-denominated"
                                : "Government-backed asset"}
                            </p>
                          </div>
                          <div
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}
                          >
                            <StatusIcon className="w-3.5 h-3.5" />
                            {inv.status}
                          </div>
                        </div>

                        {/* Middle Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 flex-1">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-1">
                              Amount Invested
                            </p>
                            <p className="text-xl md:text-2xl font-bold text-white">
                              {inv.amount}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-1">
                              Yield Rate
                            </p>
                            <p className="text-xl md:text-2xl font-bold text-green-400">
                              +{inv.yieldRate}
                            </p>
                          </div>
                        </div>

                        {/* Highlight Box */}
                        <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/5 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                            <Calendar className="w-4 h-4 text-vestra-accent" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">
                              {inv.highlight}
                            </p>
                            <p className="text-xs text-vestra-textMuted">
                              {inv.type === "eurobond"
                                ? "Pays every 6 months"
                                : "Locked until maturity"}
                            </p>
                          </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="space-y-6 mt-auto">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-vestra-textMuted">
                                Accrued Earnings
                              </span>
                              <span className="text-white font-medium">
                                {inv.accrued}
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <motion.div
                                initial={{
                                  width: 0,
                                }}
                                animate={{
                                  width: `${inv.progress}%`,
                                }}
                                transition={{
                                  duration: 1,
                                  delay: 0.2,
                                }}
                                className="h-full bg-gradient-to-r from-vestra-accent to-blue-400 rounded-full"
                              />
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              navigate(
                                inv.type === "eurobond"
                                  ? "/eurobond-holding"
                                  : `/portfolio/${inv.id}`,
                              )
                            }
                            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
                          >
                            View Details
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="glass-card bg-white/5 rounded-3xl p-12 text-center border-white/5">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-vestra-textMuted" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    No active investments
                  </h3>
                  <p className="text-vestra-textMuted mb-6">
                    You don't have any active investments yet.
                  </p>
                  <Link
                    to="/assets"
                    className="inline-flex items-center gap-2 bg-vestra-accent hover:bg-vestra-accentHover text-white rounded-full px-6 py-2.5 font-medium transition-colors"
                  >
                    Browse Assets
                  </Link>
                </div>
              ))}

            {activeTab === "matured" &&
              (maturedInvestments.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {maturedInvestments.map((inv, i) => (
                    <motion.div
                      key={inv.id}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: i * 0.1,
                      }}
                      whileHover={{
                        y: -4,
                      }}
                      className="glass-card bg-vestra-surface p-5 md:p-8 rounded-3xl border-white/5 relative group transition-all duration-300 hover:shadow-glow flex flex-col h-full"
                    >
                      {/* Top Row */}
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">
                            {inv.assetName}
                          </h3>
                          <p className="text-sm text-vestra-textMuted">
                            Matured on {inv.maturedOn}
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border bg-amber-400/10 text-amber-400 border-amber-400/20">
                          <Unlock className="w-3.5 h-3.5" />
                          Matured
                        </div>
                      </div>

                      {/* Middle Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-1">
                            Principal
                          </p>
                          <p className="text-xl md:text-2xl font-bold text-white">
                            {inv.principal}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-1">
                            Earned
                          </p>
                          <p className="text-xl md:text-2xl font-bold text-green-400">
                            +{inv.earned}
                          </p>
                        </div>
                      </div>

                      {/* Payout Highlight */}
                      <div className="bg-gradient-to-r from-amber-400/10 to-vestra-accent/10 rounded-xl p-4 mb-8 border border-amber-400/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <p className="text-xs text-vestra-textMuted mb-1">
                            Available to Withdraw
                          </p>
                          <p className="text-xl font-bold text-white">
                            {inv.payout}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <p className="text-xs text-amber-400 font-medium">
                            Act within
                          </p>
                          <p className="text-sm text-white font-semibold">
                            {inv.daysToAct} days
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                        <button
                          onClick={() => navigate(`/withdraw/${inv.id}`)}
                          className="py-3 px-6 rounded-full bg-vestra-accent hover:bg-vestra-accentHover text-white font-medium transition-colors"
                        >
                          Withdraw
                        </button>
                        <button
                          onClick={() => navigate("/assets")}
                          className="py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
                        >
                          Reinvest
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="glass-card bg-white/5 rounded-3xl p-12 text-center border-white/5">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-vestra-textMuted" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    No matured investments
                  </h3>
                  <p className="text-vestra-textMuted">
                    Investments that reach maturity will appear here, ready to
                    withdraw or reinvest.
                  </p>
                </div>
              ))}

            {activeTab === "completed" &&
              (completedInvestments.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {completedInvestments.map((inv, i) => (
                    <motion.div
                      key={inv.id}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: i * 0.1,
                      }}
                      whileHover={{
                        y: -4,
                      }}
                      className="glass-card bg-vestra-surface p-5 md:p-8 rounded-3xl border-white/5 relative group transition-all duration-300 flex flex-col h-full"
                    >
                      {/* Top Row */}
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">
                            {inv.assetName}
                          </h3>
                          <p className="text-sm text-vestra-textMuted">
                            Completed on {inv.completedOn}
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border bg-green-400/10 text-green-400 border-green-400/20">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Paid Out
                        </div>
                      </div>

                      {/* Middle Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-1">
                            Principal
                          </p>
                          <p className="text-xl font-bold text-white">
                            {inv.principal}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-1">
                            Total Return
                          </p>
                          <p className="text-xl font-bold text-white">
                            {inv.totalReturn}
                          </p>
                        </div>
                      </div>

                      {/* Stats Row */}
                      <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-vestra-textMuted mb-1">
                            Yield
                          </p>
                          <p className="text-sm font-bold text-green-400 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {inv.yieldRate}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-vestra-textMuted mb-1">
                            Duration
                          </p>
                          <p className="text-sm font-bold text-white">
                            {inv.duration}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-vestra-textMuted mb-1">
                            Earned
                          </p>
                          <p className="text-sm font-bold text-white">
                            {inv.earned}
                          </p>
                        </div>
                      </div>

                      {/* Action */}
                      <button
                        onClick={() => navigate("/assets")}
                        className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors mt-auto"
                      >
                        Reinvest Similar
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="glass-card bg-white/5 rounded-3xl p-12 text-center border-white/5">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-vestra-textMuted" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    No completed investments
                  </h3>
                  <p className="text-vestra-textMuted">
                    Investments you've fully paid out will be archived here.
                  </p>
                </div>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
