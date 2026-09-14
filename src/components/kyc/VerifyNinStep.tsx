import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { useState } from "react";
import { FormInput } from "../onboarding/FormInput";
import { StepLabel } from "../onboarding/StepLabel";
import type { KycData, UpdateKycData } from "./types";

interface VerifyNinStepProps {
  data: KycData;
  updateData: UpdateKycData;
  onNext: () => void;
}

export function VerifyNinStep({
  data,
  updateData,
  onNext,
}: VerifyNinStepProps) {
  const [error, setError] = useState("");
  const isComplete = data.nin.length === 11;

  const handleNext = () => {
    if (!isComplete) {
      setError("Please enter a valid 11-digit NIN");
      return;
    }
    setError("");
    onNext();
  };

  return (
    <div>
      <StepLabel step={2} total={4} title="Verify NIN" />
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Verify your identity
      </h2>
      <p className="mt-2 text-base text-black/55">
        Enter your National Identification Number to complete verification.
        Processed in compliance with Nigerian financial regulations.
      </p>

      <div className="mt-7 space-y-3">
        <FormInput
          endAdornment={
            isComplete ? (
              <CheckCircle2
                aria-hidden="true"
                className="text-emerald-500"
                size={18}
              />
            ) : undefined
          }
          error={error}
          maxLength={11}
          onChange={(e) =>
            updateData({ nin: e.target.value.replace(/\D/g, "") })
          }
          placeholder="National Identification Number (NIN)"
          value={data.nin}
        />
        <p className="flex items-center gap-1.5 text-xs text-black/40">
          <Lock aria-hidden="true" size={12} />
          We never share your personal information
        </p>

        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={!isComplete}
          onClick={handleNext}
          type="button"
        >
          Continue
          <ArrowRight aria-hidden="true" size={16} />
        </button>
      </div>
    </div>
  );
}
