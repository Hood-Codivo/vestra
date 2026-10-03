import { ArrowRight } from "lucide-react";
import { countries, countryDialCodes } from "./locationData";
import { StepBackButton } from "./StepBackButton";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface PersonalDetailsStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onNext: () => void;
  onBack: () => void;
}

const genders: { value: "male" | "female"; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

export function PersonalDetailsStep({
  data,
  updateData,
  onNext,
  onBack,
}: PersonalDetailsStepProps) {
  const isValid =
    data.fname.trim() !== "" &&
    data.lname.trim() !== "" &&
    data.phone.trim().length >= 7 &&
    data.dob !== "" &&
    data.sex !== "";

  return (
    <div>
      <StepBackButton onClick={onBack} />
      <div className="mt-4">
        <StepLabel step={3} title="Personal Details" />
      </div>
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Tell us about yourself
      </h2>
      <p className="mt-2 text-base text-black/55">
        Please use your name as it appears on your ID
      </p>

      <div className="mt-7 space-y-4">
        <input
          className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
          onChange={(e) => updateData({ fname: e.target.value.replace(/[^\p{L}\s'-]/gu, "") })}
          placeholder="Enter your first name"
          type="text"
          value={data.fname}
        />

        <input
          className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
          onChange={(e) => updateData({ lname: e.target.value.replace(/[^\p{L}\s'-]/gu, "") })}
          placeholder="Enter your last name"
          type="text"
          value={data.lname}
        />

        <div className="flex gap-3">
          <select
            className="w-24 shrink-0 rounded-xl border border-black/10 bg-white px-3 py-3.5 text-landing-ink focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => updateData({ phoneCountryCode: e.target.value })}
            value={data.phoneCountryCode}
          >
            {countries.map((country) => (
              <option key={country} value={countryDialCodes[country]}>
                {countryDialCodes[country]}
              </option>
            ))}
          </select>
          <input
            className="min-w-0 flex-1 rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink placeholder:text-black/40 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
            onChange={(e) => updateData({ phone: e.target.value.replace(/\D/g, "") })}
            placeholder="Phone number"
            type="tel"
            value={data.phone}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-landing-ink">Date of birth</span>
            <input
              className="w-full rounded-xl border border-black/10 px-4 py-3.5 text-landing-ink focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
              onChange={(e) => updateData({ dob: e.target.value })}
              type="date"
              max={new Date().toISOString().slice(0, 10)}
              value={data.dob}
            />
          </label>

          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-landing-ink">Gender</span>
            <div className="flex gap-2">
              {genders.map((gender) => (
                <button
                  key={gender.value}
                  type="button"
                  onClick={() => updateData({ sex: gender.value })}
                  className={`flex-1 rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors duration-200 ${
                    data.sex === gender.value
                      ? "border-landing-gold bg-landing-gold/5 text-landing-ink"
                      : "border-black/10 text-black/55 hover:border-black/20"
                  }`}
                >
                  {gender.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
          disabled={!isValid}
          onClick={onNext}
          type="button"
        >
          Continue
          <ArrowRight aria-hidden="true" size={16} />
        </button>
      </div>
    </div>
  );
}
