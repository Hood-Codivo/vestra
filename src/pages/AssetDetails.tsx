import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../components/DashboardLayout";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Info, ChevronRight } from "lucide-react";
const assetData: Record<
  string,
  {
    id: string;
    name: string;
    description: string;
    yieldRange: string;
    minInvestment: string;
    riskLevel: string;
    taxStatus: string;
    about: string;
    tenures: {
      id: string;
      label: string;
      yield: string;
    }[];
  }
> = {
  ntb: {
    id: "ntb",
    name: "Nigerian Treasury Bills",
    description:
      "Short-term discount instruments issued by the Central Bank of Nigeria on behalf of the Federal Government. Capital protected with guaranteed returns.",
    yieldRange: "10.5% - 16.0%",
    minInvestment: "NGN 50,000",
    riskLevel: "Very Low",
    taxStatus: "Tax Exempt",
    about:
      "Nigerian Treasury Bills (NTBs) are short-term debt instruments issued by the Central Bank of Nigeria on behalf of the Federal Government. They are issued at a discount to par value and mature at par. The difference between the purchase price and the maturity value represents the yield earned by the investor. NTBs are considered one of the safest investments in Nigeria as they are backed by the full faith and credit of the Federal Government.",
    tenures: [
      {
        id: "91d",
        label: "91 Days",
        yield: "10.5%",
      },
      {
        id: "182d",
        label: "182 Days",
        yield: "13.2%",
      },
      {
        id: "364d",
        label: "364 Days",
        yield: "15.8%",
      },
    ],
  },
  "fgn-bond": {
    id: "fgn-bond",
    name: "FGN Bond",
    description:
      "Long-term Federal Government bond with semi-annual coupon payments. Backed by the full faith and credit of the Federal Government of Nigeria.",
    yieldRange: "15.5% - 18.5%",
    minInvestment: "NGN 100,000",
    riskLevel: "Low",
    taxStatus: "Tax Exempt",
    about:
      "FGN Bonds are long-term debt securities issued by the Debt Management Office (DMO) on behalf of the Federal Government of Nigeria. They pay semi-annual coupon (interest) payments and return the principal at maturity. These bonds are listed on the Nigerian Stock Exchange and can be traded in the secondary market, providing liquidity to investors.",
    tenures: [
      {
        id: "5y",
        label: "5 Years",
        yield: "15.5%",
      },
      {
        id: "7y",
        label: "7 Years",
        yield: "16.8%",
      },
      {
        id: "10y",
        label: "10 Years",
        yield: "18.5%",
      },
    ],
  },
  "fgn-savings-bond": {
    id: "fgn-savings-bond",
    name: "FGN Savings Bond",
    description:
      "Retail savings instrument designed for everyday investors with quarterly interest payments and sovereign backing.",
    yieldRange: "11.0% - 13.5%",
    minInvestment: "NGN 5,000",
    riskLevel: "Very Low",
    taxStatus: "Tax Exempt",
    about:
      "The FGN Savings Bond is a retail bond designed to give ordinary Nigerians the opportunity to invest in Federal Government securities. It offers quarterly interest payments and has a low minimum investment threshold, making it accessible to a wide range of investors. The bond is backed by the full faith and credit of the Federal Government of Nigeria.",
    tenures: [
      {
        id: "2y",
        label: "2 Years",
        yield: "11.0%",
      },
      {
        id: "3y",
        label: "3 Years",
        yield: "13.5%",
      },
    ],
  },
  eurobond: {
    id: "eurobond",
    name: "FGN Eurobond",
    description:
      "Dollar-denominated sovereign bond issued in international capital markets by the Federal Government of Nigeria.",
    yieldRange: "8.5% - 10.0%",
    minInvestment: "USD 1,000",
    riskLevel: "Low",
    taxStatus: "Subject to Withholding Tax",
    about:
      "FGN Eurobonds are US dollar-denominated bonds issued by the Federal Government of Nigeria in international capital markets. They provide Nigerian investors with exposure to dollar-denominated returns, serving as a hedge against naira depreciation. These bonds are listed on international exchanges and are actively traded in the global bond market.",
    tenures: [
      {
        id: "5y",
        label: "5 Years",
        yield: "8.5%",
      },
      {
        id: "7y",
        label: "7 Years",
        yield: "9.2%",
      },
      {
        id: "10y",
        label: "10 Years",
        yield: "10.0%",
      },
    ],
  },
};
export function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const asset = assetData[id || ""];
  const [selectedTenure, setSelectedTenure] = useState(
    asset?.tenures[asset.tenures.length - 1]?.id || "",
  );
  if (!asset) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
          <Link
            to="/assets"
            className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Assets
          </Link>
          <div className="glass-card rounded-2xl p-12 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">
              Asset Not Found
            </h2>
            <p className="text-vestra-textMuted mb-6">
              The asset you're looking for doesn't exist or has been removed.
            </p>
            <Link
              to="/assets"
              className="inline-flex items-center gap-2 bg-vestra-accent hover:bg-vestra-accentHover text-white rounded-full px-6 py-2.5 font-medium transition-colors"
            >
              Browse Assets
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-10 md:space-y-16 pb-28">
        <Link
          to="/assets"
          className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textMuted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Assets
        </Link>

        {/* Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 text-sm font-medium">
            <ShieldCheck className="w-4 h-4" />
            Capital Protected
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {asset.name}
          </h1>
          <p className="text-base md:text-xl text-vestra-textMuted leading-relaxed max-w-2xl">
            {asset.description}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: "Est. Yield",
              value: asset.yieldRange,
            },
            {
              label: "Min. Investment",
              value: asset.minInvestment,
            },
            {
              label: "Risk Level",
              value: asset.riskLevel,
            },
            {
              label: "Tax Status",
              value: asset.taxStatus,
            },
          ].map((metric, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: i * 0.05,
              }}
              className="glass-card bg-white/5 p-5 md:p-6 rounded-2xl border-white/5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textMuted mb-2">
                {metric.label}
              </p>
              <p className="text-base md:text-lg font-semibold text-white">
                {metric.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tenure Selection */}
        <section className="space-y-6">
          <h3 className="text-2xl font-semibold text-white">Select Tenure</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {asset.tenures.map((tenure) => (
              <button
                key={tenure.id}
                onClick={() => setSelectedTenure(tenure.id)}
                className={`p-5 md:p-6 rounded-2xl border text-left transition-all duration-300 ${selectedTenure === tenure.id ? "bg-vestra-accent/10 border-vestra-accent shadow-glow" : "bg-white/5 border-white/10 hover:bg-white/10"}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span
                    className={`text-lg font-semibold ${selectedTenure === tenure.id ? "text-white" : "text-vestra-textMuted"}`}
                  >
                    {tenure.label}
                  </span>
                  {selectedTenure === tenure.id && (
                    <div className="w-2 h-2 rounded-full bg-vestra-accent" />
                  )}
                </div>
                <p
                  className={`text-sm ${selectedTenure === tenure.id ? "text-vestra-accent" : "text-vestra-textMuted"}`}
                >
                  Yield: {tenure.yield}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="glass-card bg-white/5 p-5 md:p-8 rounded-3xl border-white/5 space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-black mb-2">
            <Info className="w-5 h-5 text-black" />
            About this Asset
          </div>
          <p className="text-vestra-textMuted leading-relaxed">{asset.about}</p>
        </section>

        {/* CTA */}
        <div className="fixed bottom-0 left-16 md:left-64 right-0 p-4 md:p-6 bg-vestra-accent/10 backdrop-blur-xl border-t border-white/10 flex justify-center z-20">
          <button
            onClick={() => navigate(`/invest/${id}`)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-vestra-bg px-8 md:px-12 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold hover:bg-gray-200 transition-colors shadow-xl"
          >
            Invest Now
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
