import { BadgeCheck, Landmark, ShieldCheck } from "lucide-react";
import { ButtonFocus } from "./ButtonFocus";

export function Info() {
  return (
    <section className="bg-white px-6 py-24" id="protocol">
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

        <div className="info-card-grid mt-16">
          <article className="info-card relative min-h-[25rem] overflow-hidden rounded-2xl border border-black/10 bg-white p-8 text-black shadow-sm">
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-20"
              height="900"
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=85"
              width="1400"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/20" />
            <div className="relative z-10 flex h-full flex-col justify-end">
              <ShieldCheck
                aria-hidden="true"
                className="mb-5 h-10 w-10"
                strokeWidth={1.7}
              />
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                Programmatic Trust
              </h3>
              <p className="max-w-lg text-base leading-7 text-black/68">
                Assets are time-locked on the Hedera Hashgraph using HTS
                FreezeKeys until maturity.
              </p>
            </div>
          </article>

          <article className="info-card relative flex min-h-[25rem] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white p-8 text-black shadow-sm">
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-20"
              height="900"
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=85"
              width="900"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/20" />
            <Landmark
              aria-hidden="true"
              className="relative z-10 h-9 w-9 text-black/75"
              strokeWidth={1.7}
            />
            <div className="relative z-10">
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                Institutional Grade
              </h3>
              <p className="text-base leading-7 text-black/68">
                Direct access to T-Bills via SEC-licensed asset managers.
              </p>
            </div>
          </article>

          <article className="info-card relative flex min-h-[25rem] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white p-8 text-black shadow-sm">
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-20"
              height="900"
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=85"
              width="900"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/20" />
            <BadgeCheck
              aria-hidden="true"
              className="relative z-10 h-9 w-9 text-black/75"
              strokeWidth={1.7}
            />
            <div className="relative z-10">
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                Automated Compliance
              </h3>
              <p className="text-base leading-7 text-black/68">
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
