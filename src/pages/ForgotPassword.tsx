import { ArrowRight, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthLayout } from "../components/auth/AuthLayout";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { useResetPassword } from "../hooks/useResetPassword";
import { ApiError } from "../lib/http";
import { forgotPasswordSchema, resetPasswordSchema } from "../lib/schemas/auth";

const passwordRules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "One number", test: (v: string) => /\d/.test(v) },
  { label: "One special character", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export function ForgotPassword() {
  const navigate = useNavigate();
  const forgotPasswordMutation = useForgotPassword();
  const resetPasswordMutation = useResetPassword();

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const otpRefs: (HTMLInputElement | null)[] = [];

  const handleRequestCode = () => {
    const result = forgotPasswordSchema.safeParse({ email });
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    forgotPasswordMutation.mutate(result.data, {
      onSuccess: (response) => {
        setUserId(response.data.userId);
        toast.success("A reset code has been sent to your email.");
        setStep(2);
      },
      onError: (error) => {
        const message =
          error instanceof ApiError ? error.message : "We couldn't send a reset code. Please try again.";
        toast.error(message);
      },
    });
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) otpRefs[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) otpRefs[index - 1]?.focus();
  };

  const handleResetPassword = () => {
    const result = resetPasswordSchema.safeParse({
      otp: otp.join(""),
      password,
      confirmPassword,
    });

    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    if (!userId) {
      toast.error("We lost track of your reset request. Please start again.");
      setStep(1);
      return;
    }

    resetPasswordMutation.mutate(
      { userId, payload: result.data },
      {
        onSuccess: () => {
          toast.success("Password reset! Sign in with your new password.");
          navigate("/login");
        },
        onError: (error) => {
          const message =
            error instanceof ApiError ? error.message : "We couldn't reset your password. Please try again.";
          toast.error(message);
        },
      },
    );
  };

  const passwordChecks = passwordRules.map((rule) => ({ ...rule, passed: rule.test(password) }));
  const isLoading = forgotPasswordMutation.isPending || resetPasswordMutation.isPending;

  return (
    <AuthLayout
      heading={
        <>
          Reset your
          <br />
          <span className="italic text-landing-gold">password.</span>
        </>
      }
      subtitle="We'll send a one-time code to your email so you can get back into your account."
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">
        {step === 1 ? (
          <div>
            <h2 className="font-[Newsreader] text-3xl text-landing-ink">Forgot your password?</h2>
            <p className="mt-2 text-base text-black/55">
              Enter the email address linked to your account and we&apos;ll send you a reset code.
            </p>

            <div className="mt-7 space-y-4">
              <input
                className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                type="email"
                value={email}
              />

              <button
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
                disabled={!email || isLoading}
                onClick={handleRequestCode}
                type="button"
              >
                {isLoading ? (
                  <>
                    <Loader2 aria-hidden="true" size={16} className="animate-spin" />
                    Sending code...
                  </>
                ) : (
                  <>
                    Send Reset Code
                    <ArrowRight aria-hidden="true" size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="font-[Newsreader] text-3xl text-landing-ink">Enter your new password</h2>
            <p className="mt-2 text-base text-black/55">
              We sent a verification code to{" "}
              <span className="font-medium text-landing-ink">{email}</span>
            </p>

            <div className="mt-7 flex justify-between gap-2">
              {otp.map((digit, index) => (
                <input
                  className="h-14 w-12 rounded-xl border border-black/10 bg-black/[0.02] text-center text-xl font-medium text-landing-ink focus:border-landing-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
                  key={index}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  placeholder="0"
                  ref={(el) => {
                    otpRefs[index] = el;
                  }}
                  type="text"
                  value={digit}
                />
              ))}
            </div>

            <div className="mt-5 space-y-4">
              <div className="relative">
                <input
                  className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="New password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 transition-colors duration-200 hover:text-landing-ink"
                  onClick={() => setShowPassword((v) => !v)}
                  type="button"
                >
                  {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
                </button>
              </div>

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

              <div className="relative">
                <input
                  className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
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

              <button
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
                disabled={otp.some((d) => d === "") || !password || !confirmPassword || isLoading}
                onClick={handleResetPassword}
                type="button"
              >
                {isLoading ? (
                  <>
                    <Loader2 aria-hidden="true" size={16} className="animate-spin" />
                    Resetting...
                  </>
                ) : (
                  <>
                    Reset Password
                    <ArrowRight aria-hidden="true" size={16} />
                  </>
                )}
              </button>

              <button
                className="w-full text-center text-sm font-medium text-black/50 underline transition-colors duration-200 hover:text-landing-ink"
                onClick={() => setStep(1)}
                type="button"
              >
                Use a different email
              </button>
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-sm text-black/55">
          Remembered your password?{" "}
          <button
            className="font-semibold text-landing-ink transition-colors duration-200 hover:text-landing-gold"
            onClick={() => navigate("/login")}
            type="button"
          >
            Sign in
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
