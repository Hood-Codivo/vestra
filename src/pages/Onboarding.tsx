import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthLayout } from "../components/auth/AuthLayout";
import { CreateAccountStep } from "../components/onboarding/CreateAccountStep";
import { LocationStep } from "../components/onboarding/LocationStep";
import { mapToSignupPayload } from "../components/onboarding/mapToSignupPayload";
import { PersonalDetailsStep } from "../components/onboarding/PersonalDetailsStep";
import { RiskCertificationStep } from "../components/onboarding/RiskCertificationStep";
import {
  initialOnboardingData,
  type OnboardingData,
} from "../components/onboarding/types";
import { VerifyEmailStep } from "../components/onboarding/VerifyEmailStep";
import { useResendOtp } from "../hooks/useResendOtp";
import { useSignup } from "../hooks/useSignup";
import { useVerifyEmail } from "../hooks/useVerifyEmail";
import { ApiError } from "../lib/http";
import { signupSchema } from "../lib/schemas/auth";

const variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(initialOnboardingData);
  const [userId, setUserId] = useState<string | null>(null);
  const signupMutation = useSignup();
  const verifyEmailMutation = useVerifyEmail();
  const resendOtpMutation = useResendOtp();

  const updateData = (patch: Partial<OnboardingData>) =>
    setData((prev) => ({ ...prev, ...patch }));

  const goTo = (target: number) => setStep(target);
  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  const handleCreateAccount = () => {
    // A backend-created account isn't needed until we have the full profile,
    // so this step only validates locally before advancing.
    next();
  };

  const handleLocationSubmit = () => {
    const result = signupSchema.safeParse(mapToSignupPayload(data));

    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    let cameOnline = false;
    const wakingUpTimer = setTimeout(() => {
      if (!cameOnline) {
        toast.info("Hang tight — this may take a moment while we wake up the server.");
      }
    }, 4000);

    signupMutation.mutate(result.data, {
      onSuccess: (response) => {
        cameOnline = true;
        clearTimeout(wakingUpTimer);
        if (response.data?._id) setUserId(response.data._id);
        toast.success("Account created! Verify your email to continue.");
        next();
      },
      onError: (error) => {
        cameOnline = true;
        clearTimeout(wakingUpTimer);
        const message =
          error instanceof ApiError
            ? error.message
            : "We couldn't create your account. Please try again.";
        toast.error(message);
      },
    });
  };

  const handleVerifyEmail = () => {
    verifyEmailMutation.mutate(
      { email: data.email, otp: data.otp.join("") },
      {
        onSuccess: () => {
          toast.success("Email verified! Sign in to access your dashboard.");
          navigate("/login");
        },
        onError: (error) => {
          const message =
            error instanceof ApiError ? error.message : "We couldn't verify that code. Please try again.";
          toast.error(message);
        },
      },
    );
  };

  const handleResendOtp = () => {
    if (!userId) {
      toast.error("We lost track of your account. Please restart sign up.");
      return;
    }

    resendOtpMutation.mutate(
      { userId, payload: { email: data.email } },
      {
        onSuccess: () => toast.success("A new verification code is on its way."),
        onError: (error) => {
          const message =
            error instanceof ApiError ? error.message : "We couldn't resend the code. Please try again.";
          toast.error(message);
        },
      },
    );
  };

  return (
    <AuthLayout
      heading={
        <>
          Invest with
          <br />
          <span className="italic text-landing-gold">confidence.</span>
        </>
      }
      subtitle="Join Vestra and access carefully curated real-world assets designed for long-term wealth creation."
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            animate="animate"
            exit="exit"
            initial="initial"
            key={step}
            transition={{ duration: 0.25 }}
            variants={variants}
          >
            {step === 1 && (
              <CreateAccountStep
                data={data}
                onNext={handleCreateAccount}
                onSignIn={() => navigate("/login")}
                updateData={updateData}
              />
            )}
            {step === 2 && (
              <RiskCertificationStep
                data={data}
                onBack={back}
                onNext={next}
                updateData={updateData}
              />
            )}
            {step === 3 && (
              <PersonalDetailsStep
                data={data}
                onBack={back}
                onNext={next}
                updateData={updateData}
              />
            )}
            {step === 4 && (
              <LocationStep
                data={data}
                isSubmitting={signupMutation.isPending}
                onBack={back}
                onNext={handleLocationSubmit}
                updateData={updateData}
              />
            )}
            {step === 5 && (
              <VerifyEmailStep
                data={data}
                isResending={resendOtpMutation.isPending}
                isVerifying={verifyEmailMutation.isPending}
                onChangeEmail={() => goTo(1)}
                onResend={handleResendOtp}
                onVerify={handleVerifyEmail}
                updateData={updateData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
}
