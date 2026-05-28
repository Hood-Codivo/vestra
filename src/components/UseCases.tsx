import { TimerReset } from "lucide-react";
import { practiceVideo } from "../data";

export function UseCases() {
  return (
    <section className="bg-white px-6 py-24" id="yields">
      <div className="mx-auto grid max-w-[88rem] gap-12 md:grid-cols-[0.72fr_1.28fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-black/45">
            VESTRA in Practice
          </p>
          <h2 className="mb-5 text-5xl font-medium tracking-tight text-black md:text-6xl">
            Use modes
          </h2>
          <p className="max-w-xl text-xl leading-9 text-black/65">
            VESTRA gives individuals a disciplined route into sovereign wealth
            products while helping corporate treasuries turn idle NGN balances
            into transparent, auditable yield positions.
          </p>
        </div>

        <div className="relative min-h-[38rem] overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
          <video
            autoPlay
            className="absolute inset-0 h-full w-full object-cover"
            loop
            muted
            playsInline
            src={practiceVideo}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/20" />
          <div className="relative z-10 flex h-full min-h-[38rem] flex-col justify-end p-8 text-black md:p-12">
            <TimerReset
              aria-hidden="true"
              className="mb-6 h-11 w-11 text-black/75"
              strokeWidth={1.6}
            />
            <h3 className="mb-4 text-4xl font-semibold tracking-tight">
              Corporate Treasury
            </h3>
            <p className="max-w-xl text-lg leading-8 text-black/68">
              Automate idle capital into sovereign yields with tamper-proof
              audit logs (HCS) and seamless NGN payouts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
