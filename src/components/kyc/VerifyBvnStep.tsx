import { ArrowRight, Lock } from "lucide-react";
import { useState } from "react";
import { FormInput } from "../onboarding/FormInput";
import { StepLabel } from "../onboarding/StepLabel";
import type { KycData, UpdateKycData } from "./types";

interface VerifyBvnStepProps {
  data: KycData;
  updateData: UpdateKycData;
  onNext: () => void;
}

export function VerifyBvnStep({
  data,
  updateData,
  onNext,
}: VerifyBvnStepProps) {
  const [error, setError] = useState("");

  const handleNext = () => {
    if (data.bvn.length !== 11) {
      setError("Please enter a valid 11-digit BVN");
      return;
    }
    setError("");
    onNext();
  };

  return (
    <div>
      <StepLabel step={1} total={3} title="Verify BVN" />
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Verify banking identity
      </h2>
      <p className="mt-2 text-base text-black/55">
        Your BVN helps us confirm who you are and protects your account. It
        is encrypted and never shared.
      </p>

      <div className="mt-7 space-y-3">
        <FormInput
          error={error}
          maxLength={11}
          onChange={(e) =>
            updateData({ bvn: e.target.value.replace(/\D/g, "") })
          }
          placeholder="Bank Verification Number (BVN)"
          value={data.bvn}
        />
        <p className="flex items-center gap-1.5 text-xs text-black/40">
          <Lock aria-hidden="true" size={12} />
          We never share your personal information
        </p>

        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={data.bvn.length < 11}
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
