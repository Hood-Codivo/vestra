import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSubmitKyc } from "../../hooks/useSubmitKyc";
import { ApiError } from "../../lib/http";
import { ReviewStep } from "./ReviewStep";
import { initialKycData, type KycData } from "./types";
import { VerifyBvnStep } from "./VerifyBvnStep";
import { VerifyNinStep } from "./VerifyNinStep";

interface KycModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export function KycModal({ isOpen, onClose }: KycModalProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<KycData>(initialKycData);
  const submitKycMutation = useSubmitKyc();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setData(initialKycData);
    }
  }, [isOpen]);

  const updateData = (patch: Partial<KycData>) =>
    setData((prev) => ({ ...prev, ...patch }));

  const goTo = (target: number) => setStep(target);
  const next = () => setStep((prev) => prev + 1);

  const handleSubmit = () => {
    submitKycMutation.mutate(
      { bvn: data.bvn, nin: data.nin },
      {
        onSuccess: (response) => {
          toast.success(response.message);
          onClose();
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "We couldn't submit your KYC details. Please try again.";
          toast.error(message);
        },
      },
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/40"
        >
          <div
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="flex min-h-full items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-8"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-5 top-5 text-vestra-textDarkMuted transition-colors hover:text-vestra-textDark"
              >
                <X className="h-5 w-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  animate="animate"
                  exit="exit"
                  initial="initial"
                  key={step}
                  transition={{ duration: 0.25 }}
                  variants={variants}
                  className="pr-8"
                >
                  {step === 1 && (
                    <VerifyBvnStep data={data} onNext={next} updateData={updateData} />
                  )}
                  {step === 2 && (
                    <VerifyNinStep data={data} onNext={next} updateData={updateData} />
                  )}
                  {step === 3 && (
                    <ReviewStep
                      data={data}
                      isSubmitting={submitKycMutation.isPending}
                      onEditStep={goTo}
                      onSubmit={handleSubmit}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
