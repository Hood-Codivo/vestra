import { howItWorks } from "../../data/landing";

export function HowItWorks() {
  return (
    <section className="bg-[#F9F8F5] px-6 py-24 md:px-12" id="how-it-works">
      <div className="mx-auto max-w-[90rem]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/40">
          How it works
        </p>
        <h2 className="mt-4 font-[Newsreader] text-4xl text-landing-ink md:text-5xl">
          Your journey to{" "}
          <span className="italic text-landing-gold">better returns</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-black/55">
          From creating your account to tracking your returns, every step is
          designed to be simple, transparent, and secure.
        </p>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-6 right-[calc((100%-7.5rem)/4-1.5rem)] top-6 hidden h-px bg-black/15 lg:block" />
          {howItWorks.map((item) => (
            <div className="relative" key={item.step}>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-[#F9F8F5] text-sm font-medium text-black/60">
                {item.step}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-landing-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-black/55">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
