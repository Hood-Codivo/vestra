import { Fingerprint, Landmark, ScrollText, ShieldCheck } from "lucide-react";
import { trustFeatures } from "../../data/landing";

const icons = [Landmark, ShieldCheck, ScrollText, Fingerprint];

export function TrustFeatures() {
  return (
    <section className="bg-[#F6F3EC] px-6 py-24 md:px-12" id="security">
      <div className="mx-auto max-w-[90rem]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/40">
              Built on trust
            </p>
            <h2 className="mt-4 font-[Newsreader] text-4xl text-landing-ink md:text-5xl">
              Your confidence comes first.
            </h2>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
            SEC Regulated · NDIC Insured
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {trustFeatures.map((feature, index) => {
            const Icon = icons[index];
            return (
              <div className="relative" key={feature.title}>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-0 font-serif text-6xl text-black/5"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-landing-cream text-landing-gold">
                  <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
                </div>
                <h3 className="relative mt-5 text-lg font-semibold text-landing-ink">
                  {feature.title}
                </h3>
                <p className="relative mt-2 max-w-xs text-base leading-7 text-black/55">
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
