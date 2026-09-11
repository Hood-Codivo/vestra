import { heroStats } from "../../data/landing";
import Container from "../../assets/image/Container.png";

export function StatsSection() {
  return (
    <section className="bg-white px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-[90rem] gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <h2 className="font-newsreader text-4xl leading-[1.15] text-landing-ink md:text-5xl">
            For decades, the best opportunities belonged to institutions.
            <br />
            <span className="italic text-landing-gold">
              We&apos;re changing that.
            </span>
          </h2>
          <div className="mt-8 h-px font-inter w-16 bg-landing-gold" />
          <p className="mt-8 max-w-lg text-lg leading-8 text-black/55">
            High-yield government assets have historically been difficult to
            access — locked behind high minimums, complex paperwork, and opaque
            processes. Until now.
          </p>

          <div className="font-newsreader mt-12 grid max-w-lg grid-cols-3 gap-8 border-t border-black/10 pt-8">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-newsreader text-3xl text-landing-ink md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-black/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-2xl border border-black/10 ">
          <div className="relative aspect-[4/5] w-full">
            <img alt="" className="h-full w-full" src={Container} />
          </div>
        </div>
      </div>
    </section>
  );
}
