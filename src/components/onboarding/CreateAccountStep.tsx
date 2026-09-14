import { ArrowRight, Check, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface CreateAccountStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onNext: () => void;
  onSignIn: () => void;
}

const passwordRules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "One number", test: (v: string) => /\d/.test(v) },
  { label: "One special character", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export function CreateAccountStep({
  data,
  updateData,
  onNext,
  onSignIn,
}: CreateAccountStepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordChecks = passwordRules.map((rule) => ({
    ...rule,
    passed: rule.test(data.password),
  }));
  const isPasswordValid = passwordChecks.every((rule) => rule.passed);

  const isValid =
    data.email.trim() !== "" &&
    isPasswordValid &&
    data.password === data.confirmPassword &&
    data.confirmPassword !== "";

  return (
    <div>
      <h2 className="font-[Newsreader] text-3xl text-landing-ink">
        Create your account
      </h2>
      <p className="mt-2 text-base text-black/55">
        Start building your investment portfolio today
      </p>

      <div className="mt-7 space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-landing-ink">Email address</span>
          <input
            className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => updateData({ email: e.target.value })}
            placeholder="you@example.com"
            type="email"
            value={data.email}
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-landing-ink">Password</span>
          <div className="relative">
            <input
              className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
              onChange={(e) => updateData({ password: e.target.value })}
              placeholder="Create a password"
              type={showPassword ? "text" : "password"}
              value={data.password}
            />
            <button
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 transition-colors duration-200 hover:text-landing-ink"
              onClick={() => setShowPassword((v) => !v)}
              type="button"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" size={18} />
              ) : (
                <Eye aria-hidden="true" size={18} />
              )}
            </button>
          </div>
        </label>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-xl bg-black/[0.03] px-4 py-3">
          {passwordChecks.map((rule) => (
            <div
              key={rule.label}
              className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${
                rule.passed ? "text-emerald-600" : "text-black/40"
              }`}
            >
              <Check aria-hidden="true" size={13} className="shrink-0" />
              {rule.label}
            </div>
          ))}
        </div>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-landing-ink">Confirm Password</span>
          <div className="relative">
            <input
              className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
              onChange={(e) => updateData({ confirmPassword: e.target.value })}
              placeholder="Re-enter your password"
              type={showConfirmPassword ? "text" : "password"}
              value={data.confirmPassword}
            />
            <button
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 transition-colors duration-200 hover:text-landing-ink"
              onClick={() => setShowConfirmPassword((v) => !v)}
              type="button"
            >
              {showConfirmPassword ? (
                <EyeOff aria-hidden="true" size={18} />
              ) : (
                <Eye aria-hidden="true" size={18} />
              )}
            </button>
          </div>
          {data.confirmPassword !== "" && data.confirmPassword !== data.password && (
            <span className="block text-xs text-red-500">Passwords do not match</span>
          )}
        </label>

        <p className="text-xs leading-relaxed text-black/45">
          By creating an account, you agree to Vestra&apos;s{" "}
          <a className="font-medium text-landing-ink underline hover:text-landing-gold" href="#">
            Privacy Policy
          </a>
          ,{" "}
          <a className="font-medium text-landing-ink underline hover:text-landing-gold" href="#">
            Terms of Use
          </a>
          , and{" "}
          <a className="font-medium text-landing-ink underline hover:text-landing-gold" href="#">
            Investment Disclaimer
          </a>
          .
        </p>

        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={!isValid}
          onClick={onNext}
          type="button"
        >
          Continue
          <ArrowRight aria-hidden="true" size={16} />
        </button>

        <p className="text-center text-sm text-black/55">
          Already have an account?{" "}
          <button
            className="font-semibold text-landing-ink transition-colors duration-200 hover:text-landing-gold"
            onClick={onSignIn}
            type="button"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
