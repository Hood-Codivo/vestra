import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import { useState } from "react";
import { StepBackButton } from "./StepBackButton";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface RiskCertificationStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onNext: () => void;
  onBack: () => void;
}

export function RiskCertificationStep({
  data,
  updateData,
  onNext,
  onBack,
}: RiskCertificationStepProps) {
  const [showRejection, setShowRejection] = useState(false);

  const handleContinue = () => {
    if (data.riskAcknowledged === true) {
      onNext();
    } else {
      setShowRejection(true);
    }
  };

  return (
    <div>
      <StepBackButton onClick={onBack} />
      <div className="mt-4">
        <StepLabel step={2} title="Risk Certification" />
      </div>
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Understand the risk
      </h2>
      <p className="mt-2 text-base text-black/55">
        Do you certify that you understand the risks of investments, and that
        your investment could go to zero?
      </p>

      <div className="mt-7 space-y-3">
        <button
          type="button"
          onClick={() => updateData({ riskAcknowledged: true })}
          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors duration-200 ${
            data.riskAcknowledged === true
              ? "border-landing-gold bg-landing-gold/5"
              : "border-black/10 hover:border-black/20"
          }`}
        >
          <span
            className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-2 ${
              data.riskAcknowledged === true ? "border-landing-gold" : "border-black/25"
            }`}
          >
            {data.riskAcknowledged === true && (
              <span className="h-2 w-2 rounded-full bg-landing-gold" />
            )}
          </span>
          <span className="font-medium text-landing-ink">Yes, I understand</span>
        </button>

        <button
          type="button"
          onClick={() => updateData({ riskAcknowledged: false })}
          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors duration-200 ${
            data.riskAcknowledged === false
              ? "border-landing-gold bg-landing-gold/5"
              : "border-black/10 hover:border-black/20"
          }`}
        >
          <span
            className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-2 ${
              data.riskAcknowledged === false ? "border-landing-gold" : "border-black/25"
            }`}
          >
            {data.riskAcknowledged === false && (
              <span className="h-2 w-2 rounded-full bg-landing-gold" />
            )}
          </span>
          <span className="font-medium text-landing-ink">No</span>
        </button>

        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={data.riskAcknowledged === null}
          onClick={handleContinue}
          type="button"
        >
          Continue
          <ArrowRight aria-hidden="true" size={16} />
        </button>
      </div>

      <AnimatePresence>
        {showRejection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.target === e.currentTarget && setShowRejection(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.15 }}
              className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-landing-gold/10 text-landing-gold">
                <Info aria-hidden="true" size={26} />
              </div>
              <h3 className="font-[Newsreader] text-2xl text-landing-ink">
                Thank you for your time
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-black/55">
                Understanding investment risk is required to open a Vestra
                account. You&apos;re welcome to come back once you&apos;re
                ready to acknowledge this.
              </p>
              <button
                className="mt-6 w-full rounded-xl bg-landing-ink px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg"
                onClick={() => setShowRejection(false)}
                type="button"
              >
                Go Back
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
