import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronDown, Loader2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { NIGERIAN_BANKS } from "../../data/nigerianBanks";
import { useWithdrawWallet } from "../../hooks/useWithdrawWallet";
import { ApiError } from "../../lib/http";
import { formatMoneyFull } from "../opportunities/tokenFormat";

interface WithdrawModalProps {
  isOpen: boolean;
  memberId: string | undefined;
  availableBalance: number;
  onClose: () => void;
  onWithdrawn: () => void;
}

// Confirmed live against the real endpoint: it rejects anything below this
// with "Cannot withdraw less than 10000 NGN".
const MINIMUM_WITHDRAWAL = 10_000;

export function WithdrawModal({
  isOpen,
  memberId,
  availableBalance,
  onClose,
  onWithdrawn,
}: WithdrawModalProps) {
  const [amount, setAmount] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const withdrawMutation = useWithdrawWallet();

  const numAmount = Number(amount || "0");
  const isAmountValid =
    numAmount >= MINIMUM_WITHDRAWAL && numAmount <= availableBalance;
  const isAccountNumberValid = accountNumber.length === 10;
  const isValid =
    isAmountValid &&
    bankName !== "" &&
    isAccountNumberValid &&
    accountName.trim().length > 1;

  const reset = () => {
    setAmount("");
    setBankName("");
    setAccountNumber("");
    setAccountName("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = () => {
    if (!memberId) {
      toast.error(
        "We couldn't find your investor profile. Please try again in a moment.",
      );
      return;
    }
    if (numAmount > availableBalance) {
      toast.error(
        `You only have ${formatMoneyFull(availableBalance, "NGN")} available.`,
      );
      return;
    }
    if (numAmount < MINIMUM_WITHDRAWAL) {
      toast.error(
        `Minimum withdrawal is ${formatMoneyFull(MINIMUM_WITHDRAWAL, "NGN")}.`,
      );
      return;
    }
    if (!isValid) {
      toast.error("Fill in the amount, bank, account number and account name.");
      return;
    }

    withdrawMutation.mutate(
      {
        memberId,
        payload: {
          amount: numAmount,
          bank_name: bankName,
          account_name: accountName.trim(),
          account_number: accountNumber,
          currency: "NGN",
        },
      },
      {
        onSuccess: (response) => {
          toast.success(response.message);
          reset();
          onWithdrawn();
          onClose();
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "We couldn't process this withdrawal. Please try again.";
          toast.error(message);
        },
      },
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.target === e.currentTarget && handleClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Back"
                  className="mt-1 text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                  <h2 className="font-newsreader text-2xl text-vestra-textDark">
                    Withdraw NGN Wallet
                  </h2>
                  <p className="mt-1 text-sm text-vestra-textDarkMuted">
                    Available {formatMoneyFull(availableBalance, "NGN")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-6 text-sm text-vestra-textDarkMuted">
              Amount to withdraw
            </p>
            <div className="mt-2 rounded-2xl border border-slate-200 px-5 py-5">
              <input
                type="text"
                inputMode="numeric"
                autoFocus
                value={formatMoneyFull(numAmount, "NGN")}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
                className={`w-full bg-transparent font-newsreader text-3xl outline-none sm:text-4xl ${
                  numAmount > 0 ? "text-vestra-textDark" : "text-slate-400"
                }`}
              />
            </div>
            {numAmount > availableBalance ? (
              <p className="mt-2 text-sm text-red-500">
                Exceeds your available balance.
              </p>
            ) : numAmount > 0 && numAmount < MINIMUM_WITHDRAWAL ? (
              <p className="mt-2 text-sm text-red-500">
                Minimum withdrawal is{" "}
                {formatMoneyFull(MINIMUM_WITHDRAWAL, "NGN")}.
              </p>
            ) : (
              <p className="mt-2 text-sm text-vestra-textDarkMuted">
                Minimum {formatMoneyFull(MINIMUM_WITHDRAWAL, "NGN")}.
              </p>
            )}

            <label className="mt-5 block">
              <span className="text-sm text-vestra-textDarkMuted">Bank</span>
              <div className="relative mt-2">
                <select
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 px-4 py-3 pr-10 text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
                >
                  <option value="" disabled>
                    Select your bank
                  </option>
                  {NIGERIAN_BANKS.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
              </div>
            </label>

            <label className="mt-4 block">
              <span className="text-sm text-vestra-textDarkMuted">
                Account number
              </span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={accountNumber}
                onChange={(e) =>
                  setAccountNumber(
                    e.target.value.replace(/\D/g, "").slice(0, 10),
                  )
                }
                placeholder="10-digit NUBAN"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
              />
            </label>

            <label className="mt-4 block">
              <span className="text-sm text-vestra-textDarkMuted">
                Account name
              </span>
              <input
                type="text"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Name on the account"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-vestra-textDark focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent"
              />
            </label>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isValid || withdrawMutation.isPending}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-vestra-sidebar py-4 text-base font-semibold text-white transition-colors hover:bg-vestra-sidebarDeep disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-white"
            >
              {withdrawMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Withdraw"
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
