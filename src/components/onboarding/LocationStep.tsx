import { ArrowRight, Loader2 } from "lucide-react";
import { Dropdown } from "./Dropdown";
import { countries, nigerianStates } from "./locationData";
import { StepBackButton } from "./StepBackButton";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface LocationStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onNext: () => void;
  onBack: () => void;
  isSubmitting?: boolean;
}

export function LocationStep({
  data,
  updateData,
  onNext,
  onBack,
  isSubmitting = false,
}: LocationStepProps) {
  const isNigeria = data.country === "Nigeria";

  const isValid =
    data.homeAddress.trim() !== "" &&
    data.country.trim() !== "" &&
    data.state.trim() !== "" &&
    data.city.trim() !== "";

  return (
    <div>
      <StepBackButton onClick={onBack} />
      <div className="mt-4">
        <StepLabel step={4} title="Location" />
      </div>
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Where are you located?
      </h2>
      <p className="mt-2 text-base text-black/55">
        Let us know where you&apos;re signing up from
      </p>

      <div className="mt-7 space-y-4">
        <input
          className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
          onChange={(e) => updateData({ homeAddress: e.target.value })}
          placeholder="Enter your address"
          type="text"
          value={data.homeAddress}
        />

        <Dropdown
          value={data.country}
          options={countries}
          placeholder="Select your country"
          onChange={(country) => updateData({ country, state: "" })}
        />

        {isNigeria ? (
          <Dropdown
            value={data.state}
            options={nigerianStates}
            placeholder="Select state"
            onChange={(state) => updateData({ state })}
          />
        ) : (
          <input
            className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => updateData({ state: e.target.value })}
            placeholder="Enter your state / province"
            type="text"
            value={data.state}
          />
        )}

        <input
          className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
          onChange={(e) => updateData({ city: e.target.value })}
          placeholder="Enter your city"
          type="text"
          value={data.city}
        />

        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={!isValid || isSubmitting}
          onClick={onNext}
          type="button"
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" size={16} className="animate-spin" />
              Creating your account...
            </>
          ) : (
            <>
              Continue
              <ArrowRight aria-hidden="true" size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
