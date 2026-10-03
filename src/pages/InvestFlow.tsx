import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  formatDate,
  formatMoneyExact,
  formatTenor,
  tokenYield,
} from "../components/opportunities/tokenFormat";
import { DashboardLayout } from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { useBuyToken } from "../hooks/useBuyToken";
import { useTokenById } from "../hooks/useTokenById";
import { ApiError } from "../lib/http";

const steps = ["Units", "Review", "Submitted"];

const MINIMUM_UNITS = 10;

function formatUnits(value: number) {
  return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// Fees are a percentage of the units, so they can need more decimals than the
// 2 that a bought quantity is entered in (2% of 19.05 units is 0.381 units).
function formatFeeUnits(value: number) {
  return value.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

export function InvestFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const { token, isLoading, isError, notFound, refetch } = useTokenById(id);
  const [unitsInput, setUnitsInput] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const buyTokenMutation = useBuyToken();

  if (isLoading) {
    return (
      <DashboardLayout title="Invest">
        <div className="flex items-center justify-center py-32">
          <Loader2 className="h-8 w-8 animate-spin text-vestra-textDarkMuted" />
        </div>
      </DashboardLayout>
    );
  }

  if (isError || notFound || !token) {
    return (
      <DashboardLayout title="Invest">
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <AlertTriangle className="h-8 w-8 text-red-400" />
          <p className="text-vestra-textDarkMuted">
            {isError
              ? "We couldn't load this investment. Please try again."
              : "This investment isn't in the current listing. It may have closed, or the link may be out of date."}
          </p>
          {isError ? (
            <button
              onClick={() => refetch()}
              className="rounded-full bg-vestra-accent px-6 py-2.5 font-medium text-white transition-colors hover:bg-vestra-accentHover"
            >
              Try again
            </button>
          ) : (
            <button
              onClick={() => navigate("/assets")}
              className="rounded-full bg-vestra-accent px-6 py-2.5 font-medium text-white transition-colors hover:bg-vestra-accentHover"
            >
              Browse Assets
            </button>
          )}
        </div>
      </DashboardLayout>
    );
  }

  // The buy endpoint's "amount" is a unit count, so the user enters units directly.
  // Everything else is derived from that: price = units x unit price, and the fee is
  // the token's buy_fee percent of that price.
  const pricePerUnit = token.price?.buy || 1;
  const yieldRate = tokenYield(token) / 100;
  const numUnits = Number(unitsInput || "0");
  // The only limit enforced here is the fixed minimum of units; anything above
  // it is sent as entered and the backend responds if it is outside its range.
  const isAmountValid = numUnits >= MINIMUM_UNITS;
  const principal = numUnits * pricePerUnit;
  const buyFeePercent = token.buy_fee ?? 0;
  // The fee is a percentage of the units bought, so it is worked out in units first
  // and then priced: fee units = units x fee%, total units = units + fee units.
  const buyFeeUnits = numUnits * (buyFeePercent / 100);
  const totalUnits = numUnits + buyFeeUnits;
  const buyFeeAmount = buyFeeUnits * pricePerUnit;
  const totalRequired = totalUnits * pricePerUnit;

  const handleUnitsChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d.]/g, "");
    const [whole, ...decimals] = cleaned.split(".");
    setUnitsInput(
      decimals.length > 0 ? `${whole}.${decimals.join("").slice(0, 2)}` : whole,
    );
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep((c) => c + 1);
  };

  const handleConfirm = () => {
    const memberId = user?.getEquityMemberId;
    if (!memberId) {
      toast.error(
        "We couldn't find your investor profile. Please try again in a moment.",
      );
      return;
    }

    buyTokenMutation.mutate(
      {
        memberId,
        tokenId: token._id,
        payload: { amount: numUnits, currency: token.currency },
      },
      {
        onSuccess: (response) => {
          setOrderMessage(response.data.message);
          toast.success(response.message);
          setCurrentStep(2);
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "We couldn't submit your order. Please try again.";
          toast.error(message);
        },
      },
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="space-y-2 text-center">
              <h2 className="text-2xl font-bold text-vestra-textDark md:text-3xl">
                Enter Units
              </h2>
              <p className="text-vestra-textDarkMuted">
                How many units do you want to buy?
              </p>
            </div>

            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-medium text-vestra-textDarkMuted">
                Units
              </span>
              <input
                type="text"
                inputMode="decimal"
                value={unitsInput}
                onChange={(e) => handleUnitsChange(e.target.value)}
                placeholder="0"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-5 px-28 text-center text-2xl font-bold text-vestra-textDark shadow-sm transition-all focus:border-vestra-accent/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vestra-accent/20 md:py-6 md:px-28 md:text-3xl"
              />
              <p
                className={`mt-2 text-sm ${
                  numUnits > 0 && numUnits < MINIMUM_UNITS
                    ? "text-red-500"
                    : "text-vestra-textDarkMuted"
                }`}
              >
                Minimum {MINIMUM_UNITS} units
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Price per Unit
                </span>
                <span className="font-medium text-vestra-textDark">
                  {formatMoneyExact(pricePerUnit, token.currency)}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Price ({formatUnits(numUnits)} units)
                </span>
                <span className="font-medium text-vestra-textDark">
                  {formatMoneyExact(principal, token.currency)}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Expected Yield ({(yieldRate * 100).toFixed(1)}%)
                </span>
                <span className="font-medium text-vestra-teal">
                  + {formatMoneyExact(principal * yieldRate, token.currency)}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Maturity Value
                </span>
                <span className="font-medium text-vestra-textDark">
                  {formatMoneyExact(
                    principal * (1 + yieldRate),
                    token.currency,
                  )}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">Duration</span>
                <span className="font-medium text-vestra-textDark">
                  {formatTenor(token.tenor)}
                </span>
              </div>
              {buyFeePercent > 0 && (
                <>
                  <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                    <span className="text-vestra-textDarkMuted">
                      Buy Fee ({buyFeePercent}%)
                    </span>
                    <span className="font-medium text-vestra-textDark sm:text-right">
                      {formatFeeUnits(buyFeeUnits)} units
                      <span className="block text-xs font-normal text-vestra-textDarkMuted">
                        {formatMoneyExact(buyFeeAmount, token.currency)}
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-t border-slate-100 pt-4 text-sm sm:flex-row sm:justify-between">
                    <span className="font-medium text-vestra-textDark">
                      Total Required
                    </span>
                    <span className="font-semibold text-vestra-textDark sm:text-right">
                      {formatFeeUnits(totalUnits)} units
                      <span className="block text-xs font-normal text-vestra-textDarkMuted">
                        {formatMoneyExact(totalRequired, token.currency)}
                      </span>
                    </span>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={handleNext}
              disabled={!isAmountValid}
              className="w-full rounded-full bg-vestra-accent py-4 text-lg font-semibold text-white transition-colors hover:bg-vestra-accentHover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-vestra-textDarkMuted"
            >
              Continue to Review
            </button>
          </motion.div>
        );
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="space-y-2 text-center">
              <h2 className="text-2xl font-bold text-vestra-textDark md:text-3xl">
                Review Investment
              </h2>
              <p className="text-vestra-textDarkMuted">
                Confirm your investment details
              </p>
            </div>

            <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-5 md:p-8">
              <div className="border-b border-slate-100 pb-6">
                <p className="mb-1 text-sm text-vestra-textDarkMuted">Asset</p>
                <p className="text-lg font-semibold text-vestra-textDark md:text-xl">
                  {token.name}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <span className="text-vestra-textDarkMuted">Units</span>
                  <span className="font-medium text-vestra-textDark">
                    {formatUnits(numUnits)} @{" "}
                    {formatMoneyExact(pricePerUnit, token.currency)}/unit
                  </span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <span className="text-vestra-textDarkMuted">Price</span>
                  <span className="font-medium text-vestra-textDark">
                    {formatMoneyExact(principal, token.currency)}
                  </span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <span className="text-vestra-textDarkMuted">Duration</span>
                  <span className="font-medium text-vestra-textDark">
                    {formatTenor(token.tenor)}
                  </span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <span className="text-vestra-textDarkMuted">
                    Expected Yield
                  </span>
                  <span className="font-medium text-vestra-teal">
                    {(yieldRate * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <span className="text-vestra-textDarkMuted">
                    Maturity Date
                  </span>
                  <span className="font-medium text-vestra-textDark">
                    {formatDate(token.maturity)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Total at Maturity
                </span>
                <span className="text-xl font-bold text-vestra-textDark md:text-2xl">
                  {formatMoneyExact(
                    principal * (1 + yieldRate),
                    token.currency,
                  )}
                </span>
              </div>
            </div>

            {buyFeePercent > 0 && (
              <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex justify-between text-sm">
                  <span className="text-vestra-textDarkMuted">
                    Price ({formatUnits(numUnits)} units)
                  </span>
                  <span className="font-medium text-vestra-textDark">
                    {formatMoneyExact(principal, token.currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-vestra-textDarkMuted">
                    Buy Fee ({buyFeePercent}%)
                  </span>
                  <span className="text-right font-medium text-vestra-textDark">
                    {formatFeeUnits(buyFeeUnits)} units
                    <span className="block text-xs font-normal text-vestra-textDarkMuted">
                      {formatMoneyExact(buyFeeAmount, token.currency)}
                    </span>
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2 text-sm">
                  <span className="font-medium text-vestra-textDark">
                    Required Wallet Balance
                  </span>
                  <span className="text-right font-semibold text-vestra-textDark">
                    {formatFeeUnits(totalUnits)} units
                    <span className="block text-xs font-normal text-vestra-textDarkMuted">
                      {formatMoneyExact(totalRequired, token.currency)}
                    </span>
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={handleConfirm}
              disabled={buyTokenMutation.isPending}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-vestra-accent py-4 text-lg font-semibold text-white shadow-glow transition-colors hover:bg-vestra-accentHover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {buyTokenMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Confirm & Invest"
              )}
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center space-y-6 py-12 text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-vestra-teal/10">
              <CheckCircle2 className="h-10 w-10 text-vestra-teal" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-vestra-textDark md:text-3xl">
                Order Submitted
              </h3>
              <p className="mx-auto max-w-sm text-vestra-textDarkMuted">
                {orderMessage ||
                  "Your buy order has been submitted and is being processed."}
              </p>
            </div>
            <button
              onClick={() => navigate("/portfolio")}
              className="mt-4 rounded-full bg-vestra-accent px-8 py-3 font-semibold text-white transition-colors hover:bg-vestra-accentHover"
            >
              View Portfolio
            </button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <DashboardLayout title="Invest" subtitle={token.name}>
      <div className="mx-auto w-full max-w-lg pb-16">
        {/* <button
          onClick={() =>
            currentStep > 0 && currentStep < 2
              ? setCurrentStep((c) => c - 1)
              : navigate(-1)
          }
          className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button> */}

        <div className="mt-8">
          <div className="mb-12 flex justify-center gap-3">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div
                  className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                    i === currentStep
                      ? "bg-vestra-accent shadow-glow"
                      : i < currentStep
                        ? "bg-vestra-teal"
                        : "bg-slate-200"
                  }`}
                />
                {i < steps.length - 1 && (
                  <div
                    className={`h-px w-8 transition-colors duration-300 ${
                      i < currentStep ? "bg-vestra-teal/70" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
