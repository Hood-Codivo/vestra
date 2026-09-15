import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { StepLabel } from "../onboarding/StepLabel";
import type { KycData } from "./types";

interface ReviewStepProps {
  data: KycData;
  isSubmitting?: boolean;
  onEditStep: (step: number) => void;
  onSubmit: () => void;
}

function mask(value: string) {
  if (value.length <= 6) return value;
  return `${value.slice(0, 3)}${"•".repeat(value.length - 6)}${value.slice(-3)}`;
}

export function ReviewStep({
  data,
  isSubmitting,
  onEditStep,
  onSubmit,
}: ReviewStepProps) {
  const rows = [
    { label: "Bank verification number", value: mask(data.bvn), step: 1 },
    { label: "National ID number", value: mask(data.nin), step: 2 },
  ];

  return (
    <div>
      <StepLabel step={3} total={3} title="Review" />
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Review your information
      </h2>
      <p className="mt-2 text-base text-black/55">
        Please confirm everything looks correct before submitting.
      </p>

      <div className="mt-7 divide-y divide-black/5 rounded-2xl border border-black/10">
        {rows.map((row) => (
          <div
            className="flex items-center justify-between gap-4 px-5 py-4"
            key={row.label}
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/40">
                {row.label}
              </p>
              <p className="mt-1 truncate font-medium text-landing-ink">
                {row.value}
              </p>
            </div>
            <button
              className="shrink-0 rounded-full bg-landing-gold/10 px-3 py-1.5 text-sm font-medium text-landing-gold transition-colors duration-200 hover:bg-landing-gold/20"
              onClick={() => onEditStep(row.step)}
              type="button"
            >
              Edit
            </button>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-black/[0.03] px-4 py-3 text-sm text-black/55">
        <ShieldCheck aria-hidden="true" className="shrink-0 text-landing-gold" size={16} />
        Your data is encrypted and processed per CBN regulations.
      </div>

      <button
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
        disabled={isSubmitting}
        onClick={onSubmit}
        type="button"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="animate-spin" size={16} />
            Submitting...
          </>
        ) : (
          <>
            Submit for Verification
            <ArrowRight aria-hidden="true" size={16} />
          </>
        )}
      </button>
    </div>
  );
}
