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
  formatMoneyFull,
  formatTenor,
  tokenYield,
} from "../components/opportunities/tokenFormat";
import { useAuth } from "../context/AuthContext";
import { useBuyToken } from "../hooks/useBuyToken";
import { useTokenById } from "../hooks/useTokenById";
import { ApiError } from "../lib/http";

const steps = ["Amount", "Review", "Submitted"];

export function InvestFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const { token, isLoading, isError, notFound, refetch } = useTokenById(id);
  const [amount, setAmount] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const buyTokenMutation = useBuyToken();

  if (isLoading) {
    return (
      <div className="dashboard-shell flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-vestra-textDarkMuted" />
      </div>
    );
  }

  if (isError || notFound || !token) {
    return (
      <div className="dashboard-shell flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-center">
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
    );
  }

  const minInvestment = token.min_trade?.buy ?? 0;
  const maxInvestment = token.max_trade?.buy ?? Infinity;
  const yieldRate = tokenYield(token) / 100;
  const numAmount = Number(amount || "0");
  const isAmountValid =
    numAmount >= minInvestment && numAmount <= maxInvestment;
  // The buy endpoint's "amount" is a unit count, not a currency value (confirmed live:
  // sending amount=10000 against a ₦25/unit token demanded a ₦255,000 balance, i.e.
  // 10,000 units x ~₦25.5 after fees). Convert the naira principal the user enters into
  // units at the token's current buy price before submitting.
  const pricePerUnit = token.price?.buy || 1;
  const unitsToBuy = numAmount / pricePerUnit;
  const buyFeePercent = token.buy_fee ?? 0;
  const buyFeeAmount = numAmount * (buyFeePercent / 100);
  const totalRequired = numAmount + buyFeeAmount;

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
        payload: { amount: unitsToBuy, currency: token.currency },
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
                Enter Amount
              </h2>
              <p className="text-vestra-textDarkMuted">
                Min {formatMoneyFull(minInvestment, token.currency)}
                {Number.isFinite(maxInvestment) &&
                  ` · Max ${formatMoneyFull(maxInvestment, token.currency)}`}
              </p>
            </div>

            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-medium text-vestra-textDarkMuted">
                {token.currency}
              </span>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
                placeholder={String(minInvestment)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-5 pl-24 pr-4 text-2xl font-bold text-vestra-textDark shadow-sm transition-all focus:border-vestra-accent/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vestra-accent/20 md:py-6 md:pr-6 md:text-3xl"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Expected Yield ({(yieldRate * 100).toFixed(1)}%)
                </span>
                <span className="font-medium text-vestra-teal">
                  + {formatMoneyFull(numAmount * yieldRate, token.currency)}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-vestra-textDarkMuted">
                  Maturity Value
                </span>
                <span className="font-medium text-vestra-textDark">
                  {formatMoneyFull(numAmount * (1 + yieldRate), token.currency)}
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
                    <span className="font-medium text-vestra-textDark">
                      {formatMoneyFull(buyFeeAmount, token.currency)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-t border-slate-100 pt-4 text-sm sm:flex-row sm:justify-between">
                    <span className="font-medium text-vestra-textDark">
                      Total Required
                    </span>
                    <span className="font-semibold text-vestra-textDark">
                      {formatMoneyFull(totalRequired, token.currency)}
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
                  <span className="text-vestra-textDarkMuted">
                    Principal Amount
                  </span>
                  <span className="font-medium text-vestra-textDark">
                    {formatMoneyFull(numAmount, token.currency)}
                  </span>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <span className="text-vestra-textDarkMuted">Units</span>
                  <span className="font-medium text-vestra-textDark">
                    {unitsToBuy.toLocaleString("en-US", {
                      maximumFractionDigits: 4,
                    })}{" "}
                    @ {formatMoneyFull(pricePerUnit, token.currency)}/unit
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
                  {formatMoneyFull(numAmount * (1 + yieldRate), token.currency)}
                </span>
              </div>
            </div>

            {buyFeePercent > 0 && (
              <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex justify-between text-sm">
                  <span className="text-vestra-textDarkMuted">Investment</span>
                  <span className="font-medium text-vestra-textDark">
                    {formatMoneyFull(numAmount, token.currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-vestra-textDarkMuted">
                    Buy Fee ({buyFeePercent}%)
                  </span>
                  <span className="font-medium text-vestra-textDark">
                    {formatMoneyFull(buyFeeAmount, token.currency)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2 text-sm">
                  <span className="font-medium text-vestra-textDark">
                    Required Wallet Balance
                  </span>
                  <span className="font-semibold text-vestra-textDark">
                    {formatMoneyFull(totalRequired, token.currency)}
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
    <div className="dashboard-shell relative flex min-h-screen flex-col overflow-hidden bg-slate-50 text-vestra-textDark">
      <header className="relative z-10 p-5 md:p-8">
        <button
          onClick={() =>
            currentStep > 0 && currentStep < 2
              ? setCurrentStep((c) => c - 1)
              : navigate(-1)
          }
          className="inline-flex items-center gap-2 text-sm font-medium text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-lg">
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
      </main>
    </div>
  );
}
