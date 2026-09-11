import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { GoogleIcon } from "../auth/GoogleIcon";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface CreateAccountStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onNext: () => void;
  onSignIn: () => void;
}

export function CreateAccountStep({
  data,
  updateData,
  onNext,
  onSignIn,
}: CreateAccountStepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isValid =
    data.fullName.trim() !== "" &&
    data.email.trim() !== "" &&
    data.password.length >= 8 &&
    data.password === data.confirmPassword &&
    data.agreedToTerms;

  return (
    <div>
      <StepLabel step={1} title="Create Account" />
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Create your account
      </h2>
      <p className="mt-2 text-base text-black/55">
        Secure access to government-backed investment opportunities.
      </p>

      <div className="mt-7 space-y-4">
        <input
          className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
          onChange={(e) => updateData({ fullName: e.target.value })}
          placeholder="Full name"
          type="text"
          value={data.fullName}
        />

        <input
          className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
          onChange={(e) => updateData({ email: e.target.value })}
          placeholder="Email Address"
          type="email"
          value={data.email}
        />

        <div className="relative">
          <input
            className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => updateData({ password: e.target.value })}
            placeholder="Password"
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

        <div className="relative">
          <input
            className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => updateData({ confirmPassword: e.target.value })}
            placeholder="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            value={data.confirmPassword}
          />
          <button
            aria-label={
              showConfirmPassword ? "Hide password" : "Show password"
            }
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

        <label className="flex items-start gap-2.5 pt-1 text-sm text-black/60">
          <input
            checked={data.agreedToTerms}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-black/20 text-landing-gold focus:ring-landing-gold/30"
            onChange={(e) => updateData({ agreedToTerms: e.target.checked })}
            type="checkbox"
          />
          <span>
            I agree to Vestra&apos;s{" "}
            <a
              className="font-medium text-landing-gold underline hover:text-landing-goldMuted"
              href="#"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              className="font-medium text-landing-gold underline hover:text-landing-goldMuted"
              href="#"
            >
              Privacy Policy
            </a>
          </span>
        </label>

        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={!isValid}
          onClick={onNext}
          type="button"
        >
          Create Account
          <ArrowRight aria-hidden="true" size={16} />
        </button>

        <div className="flex items-center gap-4 py-1">
          <div className="h-px flex-1 bg-black/10" />
          <span className="text-xs font-medium text-black/40">OR</span>
          <div className="h-px flex-1 bg-black/10" />
        </div>

        <button
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-black/10 py-3.5 font-medium text-landing-ink transition-colors duration-200 hover:bg-black/[0.02]"
          type="button"
        >
          <GoogleIcon />
          Continue with Google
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
