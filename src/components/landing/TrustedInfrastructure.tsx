import { Check } from "lucide-react";
import { trustedLogos } from "../../data/landing";

export function TrustedInfrastructure() {
  return (
    <section className="border-b border-black/5 bg-white px-6 py-8 md:px-12">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-8 gap-y-4">
        <p className="border-r border-black/10 pr-8 text-xs font-semibold uppercase leading-5 tracking-[0.18em] text-[#12261F61]">
          Trusted
          <br />
          Infrastructure
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {trustedLogos.map((name) => (
            <span
              className="inline-flex items-center gap-2 text-base font-medium text-[#12261F8C]"
              key={name}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-black/25 text-[#12261F8C]">
                <Check aria-hidden="true" size={12} strokeWidth={2.5} />
              </span>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
