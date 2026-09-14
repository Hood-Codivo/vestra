import { ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface VerifyEmailStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onVerify: () => void;
  onResend: () => void;
  onChangeEmail: () => void;
  isVerifying?: boolean;
  isResending?: boolean;
}

export function VerifyEmailStep({
  data,
  updateData,
  onVerify,
  onResend,
  onChangeEmail,
  isVerifying = false,
  isResending = false,
}: VerifyEmailStepProps) {
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...data.otp];
    newOtp[index] = value;
    updateData({ otp: newOtp });
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !data.otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    onResend();
    setCountdown(60);
  };

  const formattedCountdown = `00:${countdown.toString().padStart(2, "0")}`;

  return (
    <div>
      <StepLabel step={5} title="Verify Email" />
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Check your email
      </h2>
      <p className="mt-2 text-base text-black/55">
        We sent a verification code to{" "}
        <span className="font-medium text-landing-ink">
          {data.email || "name@example.com"}
        </span>
      </p>

      <div className="mt-7 flex justify-between gap-2">
        {data.otp.map((digit, index) => (
          <input
            className="h-14 w-12 rounded-xl border border-black/10 bg-black/[0.02] text-center text-xl font-medium text-landing-ink focus:border-landing-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            key={index}
            onChange={(e) => handleOtpChange(index, e.target.value)}
            onKeyDown={(e) => handleOtpKeyDown(index, e)}
            placeholder="0"
            ref={(el) => {
              otpRefs.current[index] = el;
            }}
            type="text"
            value={digit}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center gap-2 text-center text-sm">
        {countdown > 0 ? (
          <span className="text-black/40">
            Didn&apos;t receive it? Resend in {formattedCountdown}
          </span>
        ) : (
          <button
            className="flex items-center gap-1.5 font-medium text-landing-gold hover:text-landing-goldMuted disabled:cursor-not-allowed disabled:text-black/30"
            disabled={isResending}
            onClick={handleResend}
            type="button"
          >
            {isResending && <Loader2 aria-hidden="true" size={14} className="animate-spin" />}
            Resend code
          </button>
        )}
        <button
          className="font-medium text-black/50 underline transition-colors duration-200 hover:text-landing-ink"
          onClick={onChangeEmail}
          type="button"
        >
          Change email address
        </button>
      </div>

      <button
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
        disabled={data.otp.some((d) => d === "") || isVerifying}
        onClick={onVerify}
        type="button"
      >
        {isVerifying ? (
          <>
            <Loader2 aria-hidden="true" size={16} className="animate-spin" />
            Verifying...
          </>
        ) : (
          <>
            Verify Email
            <ArrowRight aria-hidden="true" size={16} />
          </>
        )}
      </button>
    </div>
  );
}
