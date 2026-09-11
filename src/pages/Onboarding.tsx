import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/auth/AuthLayout";
import { CreateAccountStep } from "../components/onboarding/CreateAccountStep";
import { ReviewStep } from "../components/onboarding/ReviewStep";
import {
  initialOnboardingData,
  type OnboardingData,
} from "../components/onboarding/types";
import { UploadDocumentStep } from "../components/onboarding/UploadDocumentStep";
import { VerifyBvnStep } from "../components/onboarding/VerifyBvnStep";
import { VerifyEmailStep } from "../components/onboarding/VerifyEmailStep";
import { VerifyNinStep } from "../components/onboarding/VerifyNinStep";

const variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(initialOnboardingData);

  const updateData = (patch: Partial<OnboardingData>) =>
    setData((prev) => ({ ...prev, ...patch }));

  const goTo = (target: number) => setStep(target);
  const next = () => setStep((prev) => prev + 1);

  const handleSubmit = () => {
    // TODO: wire up to backend API once available.
    navigate("/dashboard");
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
                onNext={next}
                onSignIn={() => navigate("/login")}
                updateData={updateData}
              />
            )}
            {step === 2 && (
              <VerifyEmailStep
                data={data}
                onChangeEmail={() => goTo(1)}
                onNext={next}
                updateData={updateData}
              />
            )}
            {step === 3 && (
              <VerifyBvnStep data={data} onNext={next} updateData={updateData} />
            )}
            {step === 4 && (
              <VerifyNinStep data={data} onNext={next} updateData={updateData} />
            )}
            {step === 5 && (
              <UploadDocumentStep
                data={data}
                onNext={next}
                updateData={updateData}
              />
            )}
            {step === 6 && (
              <ReviewStep data={data} onEditStep={goTo} onSubmit={handleSubmit} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
}
