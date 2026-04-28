import { BadgeCheck, Landmark, ShieldCheck } from "lucide-react";
import { ButtonFocus } from "./ButtonFocus";

export function Info() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-24" id="protocol">
      <div className="mx-auto max-w-[88rem]">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="mb-8 max-w-lg text-5xl font-medium leading-tight tracking-tight text-black md:text-6xl">
              The Vault Logic.
            </h2>
            <ButtonFocus className="min-h-12 rounded-full bg-black px-7 py-3 font-semibold text-white transition-colors duration-200 hover:bg-gray-800">
              View Tenors
            </ButtonFocus>
          </div>
          <p className="max-w-2xl text-xl leading-9 text-black/65">
            VESTRA operates on a Strict Tenor model. Assets are locked
            programmatically upon purchase and are only accessible once maturity
            is reached, removing secondary market risk while preserving
            regulatory compliance.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-4">
          <article className="relative min-h-[25rem] overflow-hidden rounded-2xl bg-black p-8 text-white md:col-span-2">
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-70"
              height="900"
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=85"
              width="1400"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end">
              <ShieldCheck
                aria-hidden="true"
                className="mb-5 h-10 w-10"
                strokeWidth={1.7}
              />
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                Programmatic Trust
              </h3>
              <p className="max-w-lg text-base leading-7 text-white/78">
                Assets are time-locked on the Hedera Hashgraph using HTS
                FreezeKeys until maturity.
              </p>
            </div>
          </article>

          <article className="flex min-h-[25rem] flex-col justify-between rounded-2xl bg-[#2B2644] p-8 text-white">
            <Landmark
              aria-hidden="true"
              className="h-9 w-9 text-white/80"
              strokeWidth={1.7}
            />
            <div>
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                Institutional Grade
              </h3>
              <p className="text-base leading-7 text-white/70">
                Direct access to T-Bills via SEC-licensed asset managers.
              </p>
            </div>
          </article>

          <article className="flex min-h-[25rem] flex-col justify-between rounded-2xl bg-[#2B2644] p-8 text-white">
            <BadgeCheck
              aria-hidden="true"
              className="h-9 w-9 text-white/80"
              strokeWidth={1.7}
            />
            <div>
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                Automated Compliance
              </h3>
              <p className="text-base leading-7 text-white/70">
                Integrated KYC via NIN/BVN and automated 10% Withholding Tax
                deduction.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
