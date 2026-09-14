import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/auth/AuthLayout";
import { ReviewStep } from "../components/kyc/ReviewStep";
import { initialKycData, type KycData } from "../components/kyc/types";
import { UploadDocumentStep } from "../components/kyc/UploadDocumentStep";
import { VerifyBvnStep } from "../components/kyc/VerifyBvnStep";
import { VerifyNinStep } from "../components/kyc/VerifyNinStep";

const variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export function Kyc() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<KycData>(initialKycData);

  const updateData = (patch: Partial<KycData>) =>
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
          Verify your
          <br />
          <span className="italic text-landing-gold">identity.</span>
        </>
      }
      subtitle="A quick, one-time check so we can unlock full access to your Vestra account."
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
              <VerifyBvnStep data={data} onNext={next} updateData={updateData} />
            )}
            {step === 2 && (
              <VerifyNinStep data={data} onNext={next} updateData={updateData} />
            )}
            {step === 3 && (
              <UploadDocumentStep
                data={data}
                onNext={next}
                updateData={updateData}
              />
            )}
            {step === 4 && (
              <ReviewStep data={data} onEditStep={goTo} onSubmit={handleSubmit} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
}
