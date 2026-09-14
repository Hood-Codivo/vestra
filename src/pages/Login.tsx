import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthLayout } from "../components/auth/AuthLayout";
import { GoogleIcon } from "../components/auth/GoogleIcon";
import { useAuth } from "../context/AuthContext";
import { useSignin } from "../hooks/useSignin";
import { ApiError } from "../lib/http";
import { signinSchema } from "../lib/schemas/auth";

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const signinMutation = useSignin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const result = signinSchema.safeParse({ email, password });
    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          "Please check your details and try again.",
      );
      return;
    }
    setError("");

    signinMutation.mutate(result.data, {
      onSuccess: (response) => {
        login(response.data.token, response.data.user);
        toast.success(`Welcome back, ${response.data.user.firstName}.`);
        navigate("/dashboard");
      },
      onError: (err) => {
        const message =
          err instanceof ApiError
            ? err.message
            : "We couldn't sign you in. Please try again.";
        setError(message);
        toast.error(message);
      },
    });
  };

  const isLoading = signinMutation.isPending;
  const canSubmit = Boolean(email && password) && !isLoading;

  return (
    <AuthLayout
      heading={
        <>
          Welcome
          <br />
          <span className="italic text-landing-gold">back.</span>
        </>
      }
      subtitle="Access your portfolio and discover institutional-grade investment opportunities."
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">
        <h2 className="font-[Newsreader] text-3xl text-landing-ink">Sign in</h2>
        <p className="mt-2 text-base text-black/55">
          Welcome back. Continue your investment journey.
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            type="email"
            value={email}
          />

          <div className="relative">
            <input
              className="w-full rounded-xl border border-black/10 px-4 py-3.5 pr-12 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              value={password}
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

          <div className="flex items-center justify-between pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-black/60">
              <input
                checked={rememberMe}
                className="h-4 w-4 rounded border-black/20 text-landing-gold focus:ring-landing-gold/30"
                onChange={(e) => setRememberMe(e.target.checked)}
                type="checkbox"
              />
              Remember me
            </label>
            <button
              className="text-sm font-medium text-landing-gold transition-colors duration-200 hover:text-landing-goldMuted"
              onClick={() => navigate("/forgot-password")}
              type="button"
            >
              Forgot password?
            </button>
          </div>

          <button
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
            disabled={!canSubmit}
            type="submit"
          >
            {isLoading ? (
              <>
                <Loader2
                  aria-hidden="true"
                  className="animate-spin"
                  size={18}
                />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight aria-hidden="true" size={16} />
              </>
            )}
          </button>

          <div className="flex items-center gap-4 py-1">
            <div className="h-px flex-1 bg-black/10" />
            <span className="text-xs font-medium text-black/40">OR</span>
            <div className="h-px flex-1 bg-black/10" />
          </div>

          {/* <button
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-black/10 py-3.5 font-medium text-landing-ink transition-colors duration-200 hover:bg-black/[0.02]"
            type="button"
          >
            <GoogleIcon />
            Continue with Google
          </button> */}
        </form>

        <p className="mt-8 text-center text-sm text-black/55">
          Don&apos;t have an account?{" "}
          <button
            className="font-semibold text-landing-ink transition-colors duration-200 hover:text-landing-gold"
            onClick={() => navigate("/onboarding")}
            type="button"
          >
            Create account
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
