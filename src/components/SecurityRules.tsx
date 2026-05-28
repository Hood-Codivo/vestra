import { CheckCircle2 } from "lucide-react";
import { rules } from "../data";

export function SecurityRules() {
  return (
    <section className="bg-white px-6 py-20" id="governance">
      <div className="mx-auto grid max-w-[88rem] gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-black/45">
            Business rules
          </p>
          <h2 className="text-5xl font-medium leading-tight tracking-tight text-black md:text-6xl">
            Compliance enforced before convenience.
          </h2>
        </div>
        <div className="space-y-4">
          {rules.map((rule) => (
            <div
              className="flex gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
              key={rule}
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-1 h-6 w-6 shrink-0 text-black"
                strokeWidth={1.8}
              />
              <p className="text-xl leading-8 text-black/68">{rule}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
